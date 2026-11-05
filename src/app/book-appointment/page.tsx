import { Suspense } from "react";
import { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Book an Ayurvedic Treatment | Sandali Wellness Hikkaduwa",
  description:
    "Schedule your appointment online at Sandali Ayurvedic Wellness Centre in Hikkaduwa. Select your preferred date, time slot, and Ayurvedic massage therapy.",
};

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen bg-[#fcfaf7]">
      <Suspense fallback={<div className="py-20 text-center text-stone-500 text-sm">Loading appointment booking...</div>}>
        <BookingClient />
      </Suspense>
    </div>
  );
}
