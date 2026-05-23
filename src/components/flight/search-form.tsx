"use client";

import { useRouter } from "next/navigation";
import { useFlightStore } from "@/store/useFlightStore";

const CITIES = ["Dhaka", "Chittagong", "Sylhet", "Coxs Bazar", "Kolkata"];

export default function SearchForm() {
  const router = useRouter();

  const searchQuery = useFlightStore((state) => state.searchQuery);

  const setSearchQuery = useFlightStore((state) => state.setSearchQuery);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!searchQuery.origin || !searchQuery.destination || !searchQuery.date) {
      alert("Please select origin, destination and date");
      return;
    }

    const params = new URLSearchParams({
      origin: searchQuery.origin,
      destination: searchQuery.destination,
      date: searchQuery.date,
      passengers: searchQuery.passengers.toString(),
    });

    router.push(`/search?${params.toString()}`);
  }

  const destinationOptions = CITIES.filter(
    (city) => city !== searchQuery.origin,
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
      {/* Origin */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
        <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
          Origin
        </label>
        <select
          className="w-full text-slate-800 text-sm font-semibold outline-none bg-transparent"
          value={searchQuery.origin}
          onChange={(e) =>
            setSearchQuery({
              ...searchQuery,
              origin: e.target.value,
              destination: "",
            })
          }
        >
          <option value="">Select Origin</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Destination */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
        <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
          Destination
        </label>
        <select
          className="w-full text-slate-800 text-sm font-semibold outline-none bg-transparent disabled:opacity-40"
          value={searchQuery.destination}
          onChange={(e) =>
            setSearchQuery({
              ...searchQuery,
              destination: e.target.value,
            })
          }
          disabled={!searchQuery.origin}
        >
          <option value="">Select Destination</option>
          {destinationOptions.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Date & Passengers side by side */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Date
          </label>
          <input
            type="date"
            className="w-full text-slate-800 text-sm font-semibold outline-none bg-transparent"
            value={searchQuery.date}
            onChange={(e) =>
              setSearchQuery({
                ...searchQuery,
                date: e.target.value,
              })
            }
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
          <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
            Passengers
          </label>
          <input
            type="number"
            min={1}
            max={10}
            className="w-full text-slate-800 text-sm font-semibold outline-none bg-transparent"
            value={searchQuery.passengers}
            onChange={(e) =>
              setSearchQuery({
                ...searchQuery,
                passengers: Number(e.target.value),
              })
            }
          />
        </div>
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
        "
      >
        <span>✈</span>
        <span>Search Flights</span>
      </button>
    </form>
  );
}
