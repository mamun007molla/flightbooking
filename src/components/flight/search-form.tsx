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
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      {/* Origin */}

      <select
        className="border p-2 w-full rounded"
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

      {/* Destination */}

      <select
        className="border p-2 w-full rounded"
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

      {/* Date */}

      <input
        type="date"
        className="border p-2 w-full rounded"
        value={searchQuery.date}
        onChange={(e) =>
          setSearchQuery({
            ...searchQuery,
            date: e.target.value,
          })
        }
      />

      {/* Passenger */}

      <input
        type="number"
        min={1}
        max={10}
        className="border p-2 w-full rounded"
        value={searchQuery.passengers}
        onChange={(e) =>
          setSearchQuery({
            ...searchQuery,
            passengers: Number(e.target.value),
          })
        }
      />

      <button
        type="submit"
        className="
          px-4
          py-2
          border
          rounded
        "
      >
        Search Flights
      </button>
    </form>
  );
}
