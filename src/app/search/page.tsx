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
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Search Flights</h1>

      <SearchForm />

      <div className="mt-10 space-y-4">
        {flights.map((flight: any) => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </main>
  );
}
