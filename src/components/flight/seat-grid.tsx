"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useFlightStore } from "@/store/useFlightStore";

type Seat = {
  id: string;
  seat_number: string;
  class: "economy" | "business" | "first";
  is_available: boolean;
  extra_fee: number;
  optimistic?: boolean;
};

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
    <div className="space-y-8">
      {/* FIRST CLASS */}
      <div>
        <h2 className="font-bold text-lg mb-3">First Class</h2>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "first")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() =>
                  setSelectedSeat({
                    ...seat,
                    optimistic: true,
                  })
                }
              />
            ))}
        </div>
      </div>

      {/* BUSINESS */}
      <div>
        <h2 className="font-bold text-lg mb-3">Business Class</h2>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "business")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() =>
                  setSelectedSeat({
                    ...seat,
                    optimistic: true,
                  })
                }
              />
            ))}
        </div>
      </div>

      {/* ECONOMY */}
      <div>
        <h2 className="font-bold text-lg mb-3">Economy Class</h2>

        <div className="grid grid-cols-6 gap-2">
          {seats
            .filter((seat) => seat.class === "economy")
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                selectedSeat={selectedSeat}
                onSelect={() =>
                  setSelectedSeat({
                    ...seat,
                    optimistic: true,
                  })
                }
              />
            ))}
        </div>
      </div>

      {/* LEGEND */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded" />
          Available
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded" />
          Selected
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded" />
          Your Seat
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded" />
          Occupied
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

  const isOptimistic = selectedSeat?.id === seat.id && selectedSeat?.optimistic;

  const occupied = !seat.is_available;

  return (
    <button
      disabled={occupied}
      title={`Class: ${seat.class} | Extra Fee: ৳${seat.extra_fee}`}
      onClick={onSelect}
      className={`
        h-12
        rounded
        text-white
        text-sm
        font-medium
        transition

        ${
          occupied
            ? "bg-red-500 cursor-not-allowed"
            : isOptimistic
              ? "bg-purple-500"
              : isSelected
                ? "bg-blue-500"
                : "bg-green-500 hover:opacity-80"
        }
      `}
    >
      {seat.seat_number}
    </button>
  );
}
