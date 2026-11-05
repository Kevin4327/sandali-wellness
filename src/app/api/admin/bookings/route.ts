import { NextResponse } from "next/server";
import { getAllBookings, updateBookingStatus } from "@/lib/supabase";

export async function GET() {
  try {
    const bookings = await getAllBookings();
    return NextResponse.json({ success: true, bookings });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, notes } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, message: "Missing id or status" }, { status: 400 });
    }

    const success = await updateBookingStatus(id, status, notes);
    if (!success) {
      return NextResponse.json({ success: false, message: "Could not update booking status" }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Booking updated" });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
