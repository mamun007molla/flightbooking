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

      reset();

      router.push(`/booking-success/${booking.pnr_code}`);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Step 3 of 3
        </p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Confirm Booking
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Review your details before confirming
        </p>
      </div>

      {/* Details card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-5">
        {/* Card header */}
        <div className="bg-slate-900 px-5 py-3">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest">
            Booking Summary
          </p>
        </div>

        {/* Perforation */}
        <div className="relative flex items-center">
          <div className="w-4 h-4 rounded-full bg-slate-100 -ml-2 z-10" />
          <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
          <div className="w-4 h-4 rounded-full bg-slate-100 -mr-2 z-10" />
        </div>

        {/* Detail rows */}
        <div className="px-5 py-4 grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Passenger
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {passenger.fullName}
            </p>
          </div>

          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Nationality
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {passenger.nationality}
            </p>
          </div>

          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Seat
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {seat?.seat_number}
            </p>
          </div>

          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Class
            </p>
            <p className="text-slate-800 text-sm font-semibold capitalize">
              {seat?.class}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={handleConfirm}
        disabled={loading}
        className="
          w-full py-3 rounded-xl
          bg-slate-900 text-white
          text-sm font-semibold tracking-wide
          hover:bg-slate-700
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          flex items-center justify-center gap-2
        "
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              />
            </svg>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <span>✈</span>
            <span>Confirm Booking</span>
          </>
        )}
      </button>
    </div>
  );
}
