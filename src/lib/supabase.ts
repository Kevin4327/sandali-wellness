import { createClient } from "@supabase/supabase-js";
import { Booking, Treatment } from "@/types";
import { TREATMENTS_DATA } from "./data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== "https://your-project.supabase.co" &&
  !supabaseUrl.includes("placeholder")
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

// In-memory fallback booking store for development / preview before Supabase is connected
const memoryBookings: Booking[] = [
  {
    id: "mem-01",
    booking_reference: "SAN-X7K2A",
    customer_name: "Sarah Jenkins",
    customer_email: "sarah.j@example.com",
    customer_phone: "+44 7911 123456",
    treatment_id: "tr-01",
    treatment: TREATMENTS_DATA[0],
    appointment_date: "2026-11-10",
    start_time: "10:30",
    end_time: "11:30",
    status: "confirmed",
    special_requests: "Focus on lower back tension from flight.",
    admin_notes: "Prefers medium pressure. Tea upon arrival.",
    created_at: "2026-11-05T12:00:00Z",
  },
  {
    id: "mem-02",
    booking_reference: "SAN-M4P9Q",
    customer_name: "Lukas Weber",
    customer_email: "lukas.w@example.com",
    customer_phone: "+49 170 9876543",
    treatment_id: "tr-02",
    treatment: TREATMENTS_DATA[1],
    appointment_date: "2026-11-12",
    start_time: "14:00",
    end_time: "15:15",
    status: "pending",
    special_requests: "First time trying Shirodhara.",
    admin_notes: "Awaiting customer WhatsApp confirmation",
    created_at: "2026-11-05T13:30:00Z",
  }
];

export async function getTreatments(): Promise<Treatment[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("treatments")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return TREATMENTS_DATA;
}

export async function getTreatmentBySlug(slug: string): Promise<Treatment | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("treatments")
      .select("*")
      .eq("slug", slug)
      .single();
    if (!error && data) return data;
  }
  return TREATMENTS_DATA.find((t) => t.slug === slug) || null;
}

export async function createBooking(booking: Omit<Booking, "id" | "created_at">): Promise<{ success: boolean; message: string; bookingReference: string }> {
  if (isSupabaseConfigured && supabase) {
    // Call atomic Postgres function with row locking concurrency
    const { data, error } = await supabase.rpc("create_booking_atomic", {
      p_booking_reference: booking.booking_reference,
      p_customer_name: booking.customer_name,
      p_customer_email: booking.customer_email || null,
      p_customer_phone: booking.customer_phone,
      p_treatment_id: booking.treatment_id,
      p_appointment_date: booking.appointment_date,
      p_start_time: booking.start_time,
      p_end_time: booking.end_time,
      p_special_requests: booking.special_requests || null,
    });

    if (error) {
      return { success: false, message: error.message, bookingReference: booking.booking_reference };
    }
    const result = data?.[0];
    return {
      success: result?.success ?? true,
      message: result?.message ?? "Booking request received",
      bookingReference: booking.booking_reference
    };
  }

  // In-memory fallback simulation
  const conflict = memoryBookings.some(
    (b) =>
      b.appointment_date === booking.appointment_date &&
      b.status !== "cancelled" &&
      b.status !== "rejected" &&
      booking.start_time < b.end_time &&
      booking.end_time > b.start_time
  );

  if (conflict) {
    return {
      success: false,
      message: "This slot is already booked. Please choose another time.",
      bookingReference: booking.booking_reference
    };
  }

  const treatment = TREATMENTS_DATA.find(t => t.id === booking.treatment_id);
  const newBooking: Booking = {
    ...booking,
    id: `mem-${Date.now()}`,
    treatment,
    created_at: new Date().toISOString()
  };
  memoryBookings.unshift(newBooking);

  return {
    success: true,
    message: "Booking request confirmed",
    bookingReference: booking.booking_reference
  };
}

export async function getAllBookings(): Promise<Booking[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, treatment:treatments(*)")
      .order("appointment_date", { ascending: false });
    if (!error && data) return data;
  }
  return memoryBookings;
}

export async function updateBookingStatus(id: string, status: Booking["status"], notes?: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const updatePayload: Record<string, unknown> = { status };
    if (notes !== undefined) updatePayload.admin_notes = notes;
    const { error } = await supabase.from("bookings").update(updatePayload).eq("id", id);
    return !error;
  }
  const found = memoryBookings.find(b => b.id === id);
  if (found) {
    found.status = status;
    if (notes !== undefined) found.admin_notes = notes;
    return true;
  }
  return false;
}
