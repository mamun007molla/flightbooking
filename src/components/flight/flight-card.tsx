"use client";

import Link from "next/link";
import { useFlightStore } from "@/store/useFlightStore";

export default function FlightCard({ flight }: { flight: any }) {
  const setSelectedFlight = useFlightStore((state) => state.setSelectedFlight);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden max-w-md w-full">
      {/* Header */}
      <div className="bg-slate-900 px-5 py-4 flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            Flight
          </p>
          <h2 className="text-white text-xl font-bold tracking-tight">
            {flight.flight_no}
          </h2>
        </div>
        <span className="text-slate-400 text-2xl">✈</span>
      </div>

      {/* Perforation */}
      <div className="relative flex items-center">
        <div className="w-4 h-4 rounded-full bg-slate-100 -ml-2 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
        <div className="w-4 h-4 rounded-full bg-slate-100 -mr-2 z-10" />
      </div>

      {/* Route & Price */}
      <div className="px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              From
            </p>
            <p className="text-slate-800 text-base font-bold">
              {flight.origin}
            </p>
          </div>

          <div className="flex items-center gap-1 text-slate-300">
            <div className="w-6 h-px bg-slate-300" />
            <span className="text-xs">✈</span>
            <div className="w-6 h-px bg-slate-300" />
          </div>

          <div className="text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              To
            </p>
            <p className="text-slate-800 text-base font-bold">
              {flight.destination}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            From
          </p>
          <p className="text-slate-900 text-lg font-bold">
            ৳{flight.base_price}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-5">
        <Link
          href={`/booking/${flight.id}`}
          onClick={() => setSelectedFlight(flight)}
          className="
            block w-full text-center
            py-2.5 rounded-xl
            bg-slate-900 text-white
            text-sm font-semibold tracking-wide
            hover:bg-slate-700
            transition-all duration-200
          "
        >
          Select Flight →
        </Link>
      </div>
    </div>
  );
}
