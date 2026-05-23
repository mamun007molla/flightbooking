"use client";

import Link from "next/link";
import { useFlightStore } from "@/store/useFlightStore";

export default function FlightCard({ flight }: { flight: any }) {
  const setSelectedFlight = useFlightStore((state) => state.setSelectedFlight);

  return (
    <div className="border rounded p-4">
      <h2 className="font-bold">{flight.flight_no}</h2>

      <p>
        {flight.origin}
        {" → "}
        {flight.destination}
      </p>

      <p>৳{flight.base_price}</p>

      <Link
        href={`/booking/${flight.id}`}
        onClick={() => setSelectedFlight(flight)}
      >
        Select Flight
      </Link>
    </div>
  );
}
