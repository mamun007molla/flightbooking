"use client";

import Link from "next/link";
import { useFlightStore } from "@/store/useFlightStore";

export default function SelectedSeat() {
  const seat = useFlightStore((state) => state.selectedSeat);

  if (!seat) {
    return null;
  }

  return (
    <div className="mt-6 border rounded p-4">
      <h3 className="font-bold text-lg">Selected Seat</h3>

      <p>Seat: {seat.seat_number}</p>

      <p>Class: {seat.class}</p>

      <p>Extra Fee: ৳{seat.extra_fee}</p>

      <Link
        href={`/booking/${seat.flight_id}/passenger`}
        className="
          inline-block
          mt-4
          px-4
          py-2
          border
          rounded
        "
      >
        Continue
      </Link>
    </div>
  );
}
