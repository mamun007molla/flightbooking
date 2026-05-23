"use client";

import { Fragment } from "react";
import { useFlightStore } from "@/store/useFlightStore";

export default function SeatGrid({ seats }: { seats: any[] }) {
  const selectedSeat = useFlightStore((state) => state.selectedSeat);

  const setSelectedSeat = useFlightStore((state) => state.setSelectedSeat);

  return (
    <div className="mt-8">
      {/* Legend */}

      <div className="flex gap-6 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border rounded" />
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded" />
          <span>Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded" />
          <span>Occupied</span>
        </div>
      </div>

      {/* Seat Grid */}

      <div className="grid grid-cols-7 gap-2">
        {seats.map((seat, index) => {
          const isSelected = selectedSeat?.id === seat.id;

          return (
            <Fragment key={seat.id}>
              <button
                disabled={!seat.is_available}
                onClick={() => setSelectedSeat(seat)}
                className={`
                  h-12
                  rounded
                  border
                  font-medium
                  transition

                  ${isSelected ? "bg-blue-500 text-white border-blue-500" : ""}

                  ${
                    !seat.is_available
                      ? "bg-red-500 text-white border-red-500 cursor-not-allowed"
                      : ""
                  }

                  ${seat.is_available && !isSelected ? "hover:bg-gray-100" : ""}
                `}
              >
                {seat.seat_number}
              </button>

              {/* Aisle gap after C seat */}

              {(index + 1) % 3 === 0 && (index + 1) % 6 !== 0 && <div />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
