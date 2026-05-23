"use client";

import { useRouter } from "next/navigation";
import { useFlightStore } from "@/store/useFlightStore";

export default function PassengerForm() {
  const router = useRouter();

  const passengerForm = useFlightStore((state) => state.passengerForm);

  const setPassengerForm = useFlightStore((state) => state.setPassengerForm);

  const flight = useFlightStore((state) => state.selectedFlight);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!flight) {
      alert("No flight selected");
      return;
    }

    router.push(`/confirm-booking?flightId=${flight.id}`);
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Step 2 of 3
        </p>

        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Passenger Details
        </h1>

        <p className="text-slate-500 text-sm mt-1">
          Enter your travel document information
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Full Name
          </label>

          <input
            required
            placeholder="e.g. John Doe"
            className="w-full text-slate-800 text-sm font-semibold placeholder:text-slate-300 outline-none bg-transparent"
            value={passengerForm.fullName}
            onChange={(e) =>
              setPassengerForm({
                ...passengerForm,
                fullName: e.target.value,
              })
            }
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Passport Number
          </label>

          <input
            required
            placeholder="e.g. A12345678"
            className="w-full text-slate-800 text-sm font-semibold placeholder:text-slate-300 outline-none bg-transparent"
            value={passengerForm.passportNo}
            onChange={(e) =>
              setPassengerForm({
                ...passengerForm,
                passportNo: e.target.value,
              })
            }
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Nationality
          </label>

          <input
            required
            placeholder="e.g. Bangladeshi"
            className="w-full text-slate-800 text-sm font-semibold placeholder:text-slate-300 outline-none bg-transparent"
            value={passengerForm.nationality}
            onChange={(e) =>
              setPassengerForm({
                ...passengerForm,
                nationality: e.target.value,
              })
            }
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Date of Birth
          </label>

          <input
            required
            type="date"
            className="w-full text-slate-800 text-sm font-semibold outline-none bg-transparent"
            value={passengerForm.dob}
            onChange={(e) =>
              setPassengerForm({
                ...passengerForm,
                dob: e.target.value,
              })
            }
          />
        </div>

        <button
          type="submit"
          className="
            w-full py-3 rounded-xl
            bg-slate-900 text-white
            text-sm font-semibold tracking-wide
            hover:bg-slate-700
            transition-all duration-200
            flex items-center justify-center gap-2
            mt-2
          "
        >
          <span>Continue</span>
          <span>→</span>
        </button>
      </form>
    </div>
  );
}
