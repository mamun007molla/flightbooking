import { createClient } from "@/lib/supabase/server";
import { getSeats } from "@/actions/seats/get-seats";
import SelectedSeat from "@/components/flight/selected-seat";
import SeatGrid from "@/components/flight/seat-grid";

export default async function BookingPage({
  params,
}: {
  params: Promise<{
    flightId: string;
  }>;
}) {
  const { flightId } = await params;

  const supabase = await createClient();

  const { data: flight } = await supabase
    .from("flights")
    .select("*")
    .eq("id", flightId)
    .single();

  if (!flight) {
    return (
      <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto flex items-center justify-center">
        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-12 text-center">
          <p className="text-3xl mb-3">✈</p>
          <p className="text-slate-800 font-semibold">Flight not found</p>
        </div>
      </main>
    );
  }

  const seats = await getSeats(flightId);

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      {/* Heading */}
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Step 2 of 3
        </p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Select a Seat
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Choose your preferred seat for this flight
        </p>
      </div>

      {/* Flight summary card */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
        <div className="bg-slate-900 px-5 py-4 flex justify-between items-center">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Flight
            </p>
            <h2 className="text-white text-xl font-bold tracking-tight">
              {flight.flight_no}
            </h2>
          </div>
          <span className="text-slate-400 text-xl">✈</span>
        </div>

        <div className="relative flex items-center">
          <div className="w-4 h-4 rounded-full bg-slate-50 -ml-2 z-10" />
          <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
          <div className="w-4 h-4 rounded-full bg-slate-50 -mr-2 z-10" />
        </div>

        <div className="px-5 py-4 grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Route
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {flight.origin} → {flight.destination}
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Base Fare
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              ৳{flight.base_price}
            </p>
          </div>
        </div>
      </div>

      <SeatGrid seats={seats} flightId={flightId} />
      <SelectedSeat />
    </main>
  );
}
