"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBooking } from "@/actions/bookings/create-booking";
import { useFlightStore } from "@/store/useFlightStore";

export default function ConfirmBooking({ flightId }: { flightId: string }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const seat = useFlightStore((state) => state.selectedSeat);

  const passenger = useFlightStore((state) => state.passengerForm);

  const reset = useFlightStore((state) => state.reset);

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

      // Assignment requirement
      // clear persisted booking state
      reset();

      router.push(`/booking-success/${booking.pnr_code}`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Confirm Booking</h1>

      <div className="border rounded p-4 space-y-2">
        <p>
          <strong>Passenger:</strong> {passenger.fullName}
        </p>

        <p>
          <strong>Seat:</strong> {seat?.seat_number}
        </p>

        <p>
          <strong>Class:</strong> {seat?.class}
        </p>

        <p>
          <strong>Nationality:</strong> {passenger.nationality}
        </p>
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
          w-full
          bg-blue-500
          text-white
          hover:bg-blue-600
          transition
        "
      >
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </div>
  );
}
