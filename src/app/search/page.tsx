import SearchForm from "@/components/flight/search-form";
import FlightCard from "@/components/flight/flight-card";
import { searchFlights } from "@/actions/flights/search-flights";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    origin?: string;
    destination?: string;
  }>;
}) {
  const params = await searchParams;

  let flights = [];

  if (params.origin && params.destination) {
    flights = await searchFlights(params.origin, params.destination);
  }

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Step 1 of 3
        </p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Search Flights
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Find available flights for your route
        </p>
      </div>

      <SearchForm />

      {flights.length > 0 && (
        <div className="mt-10 space-y-4">
          {flights.map((flight: any) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      )}

      {params.origin && params.destination && flights.length === 0 && (
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl px-5 py-8 text-center">
          <p className="text-2xl mb-2">✈</p>
          <p className="text-slate-500 text-sm">
            No flights found for this route
          </p>
        </div>
      )}
    </main>
  );
}
