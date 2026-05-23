"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useFlightStore } from "@/store/useFlightStore";
import type { Seat } from "@/types/flight";

export default function SeatGrid({
  seats,
  flightId,
}: {
  seats: Seat[];
  flightId: string;
}) {
  const router = useRouter();

  const selectedSeat = useFlightStore((state) => state.selectedSeat);

  const setSelectedSeat = useFlightStore((state) => state.setSelectedSeat);

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel(`seats-${flightId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "seats",
          filter: `flight_id=eq.${flightId}`,
        },
        () => {
          router.refresh();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [flightId, router]);

  return (
    <div className="space-y-8 max-w-lg">
      {/* First Class */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest">
            First Class
          </p>

          <div className="flex-1 h-px bg-slate-100" />
        </div>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "first")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() => setSelectedSeat(seat)}
              />
            ))}
        </div>
      </div>

      {/* Business Class */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest">
            Business Class
          </p>

          <div className="flex-1 h-px bg-slate-100" />
        </div>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "business")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() => setSelectedSeat(seat)}
              />
            ))}
        </div>
      </div>

      {/* Economy Class */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest">
            Economy Class
          </p>

          <div className="flex-1 h-px bg-slate-100" />
        </div>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "economy")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() => setSelectedSeat(seat)}
              />
            ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="text-slate-500 text-xs">Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-slate-500 text-xs">Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <span className="text-slate-500 text-xs">Occupied</span>
        </div>
      </div>
    </div>
  );
}

function SeatButton({
  seat,
  selectedSeat,
  onSelect,
}: {
  seat: Seat;
  selectedSeat: Seat | null;
  onSelect: () => void;
}) {
  const isSelected = selectedSeat?.id === seat.id;

  const occupied = !seat.is_available;

  return (
    <button
      disabled={occupied}
      title={`Class: ${seat.class} | Extra Fee: ৳${seat.extra_fee}`}
      onClick={onSelect}
      className={`
        h-12 rounded-xl
        text-white text-xs font-semibold
        transition-all duration-150
        shadow-sm

        ${
          occupied
            ? "bg-red-400 cursor-not-allowed opacity-60"
            : isSelected
              ? "bg-blue-500 ring-2 ring-blue-300 ring-offset-1"
              : "bg-emerald-400 hover:bg-emerald-500 hover:shadow-md"
        }
      `}
    >
      {seat.seat_number}
    </button>
  );
}
