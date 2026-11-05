import { NextResponse } from "next/server";
import { createBooking } from "@/lib/supabase";
import { generateBookingRef } from "@/lib/utils";
import { TREATMENTS_DATA } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      customer_email,
      customer_phone,
      treatment_id,
      appointment_date,
      start_time,
      special_requests,
    } = body;

    // 1. Basic Server-side Validation
    if (!customer_name || !customer_phone || !treatment_id || !appointment_date || !start_time) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // 2. Validate treatment
    const treatment = TREATMENTS_DATA.find((t) => t.id === treatment_id);
    if (!treatment) {
      return NextResponse.json(
        { success: false, message: "Invalid treatment selected." },
        { status: 400 }
      );
    }

    // 3. Validate Date (Cannot be past date)
    const today = new Date().toISOString().split("T")[0];
    if (appointment_date < today) {
      return NextResponse.json(
        { success: false, message: "Cannot book appointments in the past." },
        { status: 400 }
      );
    }

    // 4. Calculate End Time from duration
    const [startHour, startMin] = start_time.split(":").map(Number);
    const totalMinutes = startHour * 60 + startMin + treatment.duration_minutes;
    const endHour = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    const end_time = `${String(endHour).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}`;

    // 5. Check closing time (19:00 max)
    if (endHour > 19 || (endHour === 19 && endMinutes > 0)) {
      return NextResponse.json(
        {
          success: false,
          message: "The requested treatment duration exceeds daily closing time (7:00 PM). Please select an earlier slot.",
        },
        { status: 400 }
      );
    }

    const booking_reference = generateBookingRef();

    const result = await createBooking({
      booking_reference,
      customer_name: customer_name.trim(),
      customer_email: customer_email ? customer_email.trim() : undefined,
      customer_phone: customer_phone.trim(),
      treatment_id,
      appointment_date,
      start_time,
      end_time,
      status: "pending",
      special_requests: special_requests ? special_requests.trim() : undefined,
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      bookingReference: booking_reference,
      message: "Booking request placed successfully.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
