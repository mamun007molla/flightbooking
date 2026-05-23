"use client";

import Link from "next/link";
import { useFlightStore } from "@/store/useFlightStore";

export default function SelectedSeat() {
  const seat = useFlightStore((state) => state.selectedSeat);

  if (!seat) {
    return null;
  }

  return (
    <div className="mt-6 max-w-lg bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-slate-900 px-5 py-3 flex justify-between items-center">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest">
          Selected Seat
        </p>
        <span className="text-slate-400 text-sm">✓</span>
      </div>

      {/* Perforation */}
      <div className="relative flex items-center">
        <div className="w-4 h-4 rounded-full bg-slate-100 -ml-2 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
        <div className="w-4 h-4 rounded-full bg-slate-100 -mr-2 z-10" />
      </div>

      {/* Details */}
      <div className="px-5 py-4 grid grid-cols-3 gap-4">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            Seat
          </p>
          <p className="text-slate-800 text-sm font-bold">{seat.seat_number}</p>
        </div>
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            Class
          </p>
          <p className="text-slate-800 text-sm font-bold capitalize">
            {seat.class}
          </p>
        </div>
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            Extra Fee
          </p>
          <p className="text-slate-800 text-sm font-bold">৳{seat.extra_fee}</p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-5">
        <Link
          href={`/booking/${seat.flight_id}/passenger`}
          className="
            block w-full text-center
            py-2.5 rounded-xl
            bg-slate-900 text-white
            text-sm font-semibold tracking-wide
            hover:bg-slate-700
            transition-all duration-200
          "
        >
          Continue →
        </Link>
      </div>
    </div>
  );
}
