"use server";

import { createClient } from "@/lib/supabase/server";
import { generatePNR } from "@/lib/utils/generate-pnr";

type CreateBookingPayload = {
  flightId: string;
  seatId: string;
  passenger: {
    fullName: string;
    passportNo: string;
    nationality: string;
    dob: string;
  };
};

export async function createBooking(payload: CreateBookingPayload) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  // flight
  const { data: flight, error: flightError } = await supabase
    .from("flights")
    .select("base_price")
    .eq("id", payload.flightId)
    .single();

  if (flightError || !flight) {
    throw new Error("Flight not found");
  }

  // seat
  const { data: seat, error: seatError } = await supabase
    .from("seats")
    .select("*")
    .eq("id", payload.seatId)
    .single();

  if (seatError || !seat) {
    throw new Error("Seat not found");
  }

  if (!seat.is_available) {
    throw new Error("Seat already booked");
  }

  // reserve seat
  const { error: reserveError } = await supabase
    .from("seats")
    .update({
      is_available: false,
    })
    .eq("id", payload.seatId);

  if (reserveError) {
    throw new Error(reserveError.message);
  }

  const totalPrice = Number(flight.base_price) + Number(seat.extra_fee);

  const pnrCode = generatePNR();

  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .insert({
      user_id: user.id,

      flight_id: payload.flightId,

      seat_id: payload.seatId,

      status: "confirmed",

      total_price: totalPrice,

      pnr_code: pnrCode,
    })
    .select()
    .single();

  if (bookingError) {
    throw new Error(bookingError.message);
  }

  const { error: passengerError } = await supabase.from("passengers").insert({
    booking_id: booking.id,

    full_name: payload.passenger.fullName,

    passport_no: payload.passenger.passportNo,

    nationality: payload.passenger.nationality,

    dob: payload.passenger.dob,
  });

  if (passengerError) {
    throw new Error(passengerError.message);
  }

  return booking;
}
