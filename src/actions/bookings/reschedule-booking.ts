"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function rescheduleBooking(
  bookingId: string,
  newFlightId: string,
) {
  const supabase = await createClient();

  // current booking
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .select(
      `
      *,
      flights (
        base_price
      )
    `,
    )
    .eq("id", bookingId)
    .single();

  if (bookingError || !booking) {
    throw new Error("Booking not found");
  }

  // new flight
  const { data: newFlight, error: flightError } = await supabase
    .from("flights")
    .select("base_price")
    .eq("id", newFlightId)
    .single();

  if (flightError || !newFlight) {
    throw new Error("Flight not found");
  }

  const oldPrice = Number(booking.flights.base_price);

  const newPrice = Number(newFlight.base_price);

  const feeCharged = Math.max(0, newPrice - oldPrice);

  // log reschedule
  const { error: rescheduleError } = await supabase.from("reschedules").insert({
    booking_id: bookingId,

    old_flight_id: booking.flight_id,

    new_flight_id: newFlightId,

    fee_charged: feeCharged,
  });

  if (rescheduleError) {
    throw new Error(rescheduleError.message);
  }

  // update booking
  const { error: updateError } = await supabase
    .from("bookings")
    .update({
      flight_id: newFlightId,

      status: "rescheduled",

      total_price: booking.total_price + feeCharged,
    })
    .eq("id", bookingId);

  if (updateError) {
    throw new Error(updateError.message);
  }

  redirect("/my-bookings");
}
