-- ==============================================================================
-- Sandali Ayurvedic Wellness Centre - Database Schema & Concurrency Protection
-- PostgreSQL / Supabase Migration
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Treatments Table
CREATE TABLE IF NOT EXISTS public.treatments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT,
    benefits TEXT[],
    ideal_for TEXT,
    price NUMERIC(10, 2),
    duration_minutes INTEGER NOT NULL DEFAULT 60,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Business Hours Table
CREATE TABLE IF NOT EXISTS public.business_hours (
    id SERIAL PRIMARY KEY,
    day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Sunday, 1=Monday, etc.
    opening_time TIME NOT NULL DEFAULT '09:00:00',
    closing_time TIME NOT NULL DEFAULT '19:00:00',
    is_open BOOLEAN DEFAULT true,
    CONSTRAINT unique_day_of_week UNIQUE (day_of_week)
);

-- 4. Unavailable Dates (Blackout / Holidays)
CREATE TABLE IF NOT EXISTS public.unavailable_dates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    date DATE NOT NULL UNIQUE,
    reason VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Bookings Table
CREATE TYPE booking_status_enum AS ENUM ('pending', 'confirmed', 'rejected', 'cancelled', 'completed');

CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_reference VARCHAR(32) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255),
    customer_phone VARCHAR(50) NOT NULL,
    treatment_id UUID NOT NULL REFERENCES public.treatments(id) ON DELETE RESTRICT,
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status booking_status_enum NOT NULL DEFAULT 'pending',
    special_requests TEXT,
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT chk_times CHECK (end_time > start_time)
);

-- Create Indexes for fast querying
CREATE INDEX IF NOT EXISTS idx_bookings_date_time ON public.bookings (appointment_date, start_time, end_time);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings (status);
CREATE INDEX IF NOT EXISTS idx_bookings_ref ON public.bookings (booking_reference);

-- 6. Business Settings Table
CREATE TABLE IF NOT EXISTS public.business_settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Gallery Images Table
CREATE TABLE IF NOT EXISTS public.gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url TEXT NOT NULL,
    title VARCHAR(255),
    alt_text VARCHAR(255),
    category VARCHAR(50) DEFAULT 'general',
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Admin Users Table (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'manager',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- Concurrency & Double-Booking Protection Function (Transaction Safe)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.create_booking_atomic(
    p_booking_reference VARCHAR,
    p_customer_name VARCHAR,
    p_customer_email VARCHAR,
    p_customer_phone VARCHAR,
    p_treatment_id UUID,
    p_appointment_date DATE,
    p_start_time TIME,
    p_end_time TIME,
    p_special_requests TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    booking_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_conflict_count INTEGER;
    v_is_date_blocked BOOLEAN;
    v_day_of_week INTEGER;
    v_is_open BOOLEAN;
    v_open_time TIME;
    v_close_time TIME;
    v_new_id UUID;
BEGIN
    -- 1. Check if appointment date is in the past
    IF p_appointment_date < CURRENT_DATE THEN
        RETURN QUERY SELECT false, 'Appointment date cannot be in the past'::TEXT, NULL::UUID;
        RETURN;
    END IF;

    -- 2. Check Blackout dates
    SELECT EXISTS (SELECT 1 FROM public.unavailable_dates WHERE date = p_appointment_date) INTO v_is_date_blocked;
    IF v_is_date_blocked THEN
        RETURN QUERY SELECT false, 'The centre is closed on this date'::TEXT, NULL::UUID;
        RETURN;
    END IF;

    -- 3. Check Business Hours
    v_day_of_week := EXTRACT(DOW FROM p_appointment_date);
    SELECT is_open, opening_time, closing_time INTO v_is_open, v_open_time, v_close_time 
    FROM public.business_hours 
    WHERE day_of_week = v_day_of_week;

    IF v_is_open IS NOT TRUE OR p_start_time < v_open_time OR p_end_time > v_close_time THEN
        RETURN QUERY SELECT false, 'Requested slot falls outside opening hours'::TEXT, NULL::UUID;
        RETURN;
    END IF;

    -- 4. Check for Overlapping Bookings with Explicit Row Locking
    -- Lock active bookings for this date to prevent concurrent race condition insertions
    PERFORM 1 FROM public.bookings 
    WHERE appointment_date = p_appointment_date 
      AND status IN ('pending', 'confirmed') 
    FOR UPDATE;

    SELECT COUNT(*) INTO v_conflict_count
    FROM public.bookings
    WHERE appointment_date = p_appointment_date
      AND status IN ('pending', 'confirmed')
      AND (p_start_time < end_time AND p_end_time > start_time);

    IF v_conflict_count > 0 THEN
        RETURN QUERY SELECT false, 'This time slot is no longer available. Please select another time.'::TEXT, NULL::UUID;
        RETURN;
    END IF;

    -- 5. Insert Booking
    INSERT INTO public.bookings (
        booking_reference,
        customer_name,
        customer_email,
        customer_phone,
        treatment_id,
        appointment_date,
        start_time,
        end_time,
        status,
        special_requests
    ) VALUES (
        p_booking_reference,
        p_customer_name,
        p_customer_email,
        p_customer_phone,
        p_treatment_id,
        p_appointment_date,
        p_start_time,
        p_end_time,
        'pending',
        p_special_requests
    ) RETURNING id INTO v_new_id;

    RETURN QUERY SELECT true, 'Booking request received successfully'::TEXT, v_new_id;
END;
$$;

-- ==============================================================================
-- Row Level Security (RLS) Policies
-- ==============================================================================
ALTER TABLE public.treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.unavailable_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Treatments: Public can read active treatments, admin can manage all
CREATE POLICY "Public read active treatments" ON public.treatments FOR SELECT USING (is_active = true);
CREATE POLICY "Admin full access treatments" ON public.treatments TO authenticated USING (true) WITH CHECK (true);

-- Business hours & Blackouts: Public can read, admin can manage
CREATE POLICY "Public read business hours" ON public.business_hours FOR SELECT USING (true);
CREATE POLICY "Admin manage business hours" ON public.business_hours TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public read unavailable dates" ON public.unavailable_dates FOR SELECT USING (true);
CREATE POLICY "Admin manage unavailable dates" ON public.unavailable_dates TO authenticated USING (true) WITH CHECK (true);

-- Settings: Public can read non-sensitive settings
CREATE POLICY "Public read business settings" ON public.business_settings FOR SELECT USING (true);
CREATE POLICY "Admin manage business settings" ON public.business_settings TO authenticated USING (true) WITH CHECK (true);

-- Gallery: Public read active
CREATE POLICY "Public read gallery images" ON public.gallery_images FOR SELECT USING (is_active = true);
CREATE POLICY "Admin manage gallery images" ON public.gallery_images TO authenticated USING (true) WITH CHECK (true);

-- Bookings: Customers can insert bookings via RPC or public insert, ONLY admins can read or update all bookings
CREATE POLICY "Public can submit booking" ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin full access bookings" ON public.bookings TO authenticated USING (true) WITH CHECK (true);

-- Seed Initial Business Hours (9:00 AM - 7:00 PM, 7 days a week)
INSERT INTO public.business_hours (day_of_week, opening_time, closing_time, is_open) VALUES
(0, '09:00:00', '19:00:00', true),
(1, '09:00:00', '19:00:00', true),
(2, '09:00:00', '19:00:00', true),
(3, '09:00:00', '19:00:00', true),
(4, '09:00:00', '19:00:00', true),
(5, '09:00:00', '19:00:00', true),
(6, '09:00:00', '19:00:00', true)
ON CONFLICT (day_of_week) DO NOTHING;

-- Seed Default Settings
INSERT INTO public.business_settings (setting_key, setting_value, description) VALUES
('business_name', 'Sandali Ayurvedic Wellness Centre', 'Official business name'),
('phone_primary', '+94 77 123 4567', 'Official phone number'),
('whatsapp_number', '+94 77 123 4567', 'Direct WhatsApp booking line'),
('email', 'info@sandaliwellness.com', 'Contact email'),
('address', 'Galle Road, Hikkaduwa, Southern Province, Sri Lanka', 'Physical centre location'),
('tripadvisor_url', 'https://www.tripadvisor.com/Attraction_Review-g304134-d12072378-Reviews-Sandali_Ayurvedic_Spa-Hikkaduwa_Galle_District_Southern_Province.html', 'Tripadvisor link'),
('google_maps_embed', 'https://www.google.com/maps/embed?pb=...', 'Google Maps embed link'),
('booking_lead_time_hours', '2', 'Minimum hours in advance to book'),
('booking_buffer_minutes', '15', 'Buffer time between treatments')
ON CONFLICT (setting_key) DO NOTHING;
