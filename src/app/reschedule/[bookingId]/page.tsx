import { getAllFlights } from "@/actions/flights/get-all-flights";
import { rescheduleBooking } from "@/actions/bookings/reschedule-booking";

export default async function Page({
  params,
}: {
  params: Promise<{
    bookingId: string;
  }>;
}) {
  const { bookingId } = await params;

  const flights = await getAllFlights();

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Reschedule
        </p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Choose a New Flight
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Select a flight to reschedule your booking
        </p>
      </div>

      <div className="space-y-4">
        {flights.map((flight: any) => (
          <form
            key={flight.id}
            action={async () => {
              "use server";
              await rescheduleBooking(bookingId, flight.id);
            }}
          >
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              {/* Header */}
              <div className="bg-slate-900 px-5 py-3 flex justify-between items-center">
                <div>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
                    Flight
                  </p>
                  <h2 className="text-white text-lg font-bold tracking-tight">
                    {flight.flight_no}
                  </h2>
                </div>
                <span className="text-slate-400 text-xl">✈</span>
              </div>

              {/* Perforation */}
              <div className="relative flex items-center">
                <div className="w-4 h-4 rounded-full bg-slate-50 -ml-2 z-10" />
                <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
                <div className="w-4 h-4 rounded-full bg-slate-50 -mr-2 z-10" />
              </div>

              {/* Details */}
              <div className="px-5 py-4 grid grid-cols-3 gap-4">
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
                    Departure
                  </p>
                  <p className="text-slate-800 text-sm font-semibold">
                    {new Date(flight.departs_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
                    Price
                  </p>
                  <p className="text-slate-800 text-sm font-semibold">
                    ৳{flight.base_price}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="px-5 pb-5">
                <button
                  className="
                    w-full py-2.5 rounded-xl
                    bg-slate-900 text-white
                    text-sm font-semibold tracking-wide
                    hover:bg-slate-700
                    transition-all duration-200
                    flex items-center justify-center gap-2
                  "
                >
                  <span>↺</span>
                  <span>Select Flight</span>
                </button>
              </div>
            </div>
          </form>
        ))}
      </div>
    </main>
  );
}
