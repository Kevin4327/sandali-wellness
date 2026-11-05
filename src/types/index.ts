export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'completed';

export interface Treatment {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  full_description?: string;
  benefits?: string[];
  ideal_for?: string;
  price?: number | null; // Price in LKR (or null if on enquiry)
  duration_minutes: number;
  image_url: string;
  is_active: boolean;
  is_featured?: boolean;
  sort_order: number;
}

export interface BusinessHours {
  id: number;
  day_of_week: number; // 0=Sunday, 1=Monday...
  opening_time: string; // "09:00"
  closing_time: string; // "19:00"
  is_open: boolean;
}

export interface UnavailableDate {
  id: string;
  date: string; // "YYYY-MM-DD"
  reason?: string;
}

export interface Booking {
  id: string;
  booking_reference: string;
  customer_name: string;
  customer_email?: string;
  customer_phone: string;
  treatment_id: string;
  treatment?: Treatment;
  appointment_date: string; // YYYY-MM-DD
  start_time: string; // HH:MM
  end_time: string; // HH:MM
  status: BookingStatus;
  special_requests?: string;
  admin_notes?: string;
  created_at: string;
}

export interface Review {
  id: string;
  author_name: string;
  author_photo?: string;
  rating: number; // 1-5
  text: string;
  relative_time: string;
  source: 'google' | 'tripadvisor';
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  title: string;
  alt_text: string;
  category: 'treatment' | 'atmosphere' | 'herbs' | 'rooms';
  sort_order: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  imageUrl: string;
  category: string;
}
