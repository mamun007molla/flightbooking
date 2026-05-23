"use client";

import { useState } from "react";
import { createBooking } from "@/actions/bookings/create-booking";
import { useFlightStore } from "@/store/useFlightStore";

export default function ConfirmBooking({ flightId }: { flightId: string }) {
  const [loading, setLoading] = useState(false);

  const seat = useFlightStore((state) => state.selectedSeat);

  const passenger = useFlightStore((state) => state.passengerForm);

  async function handleConfirm() {
    try {
      if (!seat) {
        alert("No seat selected");
        return;
      }

      setLoading(true);

      const booking = await createBooking({
        flightId,
        seatId: seat.id,
        passenger,
      });

      alert(`Booking Confirmed\nPNR: ${booking.pnr}`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Confirm Booking</h1>

      <div className="border rounded p-4 space-y-2">
        <p>Passenger: {passenger.fullName}</p>

        <p>Seat: {seat?.seat_number}</p>

        <p>Nationality: {passenger.nationality}</p>
      </div>

      <button
        onClick={handleConfirm}
        disabled={loading}
        className="
          mt-4
          px-4
          py-2
          border
          rounded
        "
      >
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </div>
  );
}
