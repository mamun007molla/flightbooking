import { createClient } from "@/lib/supabase/server";

interface PageProps {
  params: Promise<{
    pnr: string;
  }>;
}

export default async function BookingSuccessPage({ params }: PageProps) {
  const { pnr } = await params;

  const supabase = await createClient();

  const { data: booking } = await supabase
    .from("bookings")
    .select(
      `
      *,
      flights (
        flight_no,
        origin,
        destination,
        departs_at
      ),
      seats (
        seat_number,
        class
      )
    `,
    )
    .eq("pnr_code", pnr)
    .single();

  if (!booking) {
    return (
      <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto flex items-center justify-center">
        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-12 text-center">
          <p className="text-3xl mb-3">✈</p>
          <p className="text-slate-800 font-semibold">Booking not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      {/* Success banner */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-500 text-2xl mb-4">
          ✓
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Booking Confirmed
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Your flight has been successfully booked
        </p>
      </div>

      {/* Ticket card */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="bg-slate-900 px-5 py-4 flex justify-between items-center">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Flight
            </p>
            <h2 className="text-white text-2xl font-bold tracking-tight">
              {booking.flights?.flight_no}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              PNR
            </p>
            <p className="text-white text-sm font-bold tracking-widest">
              {booking.pnr_code}
            </p>
          </div>
        </div>

        {/* Route */}
        <div className="bg-slate-800 px-5 py-3 flex items-center justify-between">
          <div className="text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">
              From
            </p>
            <p className="text-white text-lg font-bold">
              {booking.flights?.origin}
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center gap-1 px-4">
            <div className="h-px flex-1 bg-slate-600" />
            <span className="text-slate-400 text-xs">✈</span>
            <div className="h-px flex-1 bg-slate-600" />
          </div>
          <div className="text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest">
              To
            </p>
            <p className="text-white text-lg font-bold">
              {booking.flights?.destination}
            </p>
          </div>
        </div>

        {/* Perforation */}
        <div className="relative flex items-center">
          <div className="w-4 h-4 rounded-full bg-slate-50 -ml-2 z-10" />
          <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-1" />
          <div className="w-4 h-4 rounded-full bg-slate-50 -mr-2 z-10" />
        </div>

        {/* Details */}
        <div className="px-5 py-4 grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Departure
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {new Date(booking.flights?.departs_at).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Seat
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              {booking.seats?.seat_number}
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Class
            </p>
            <p className="text-slate-800 text-sm font-semibold capitalize">
              {booking.seats?.class}
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
              Total Fare
            </p>
            <p className="text-slate-800 text-sm font-semibold">
              ৳{booking.total_price}
            </p>
          </div>
        </div>

        {/* Footer strip */}
        <div className="bg-emerald-50 border-t border-emerald-100 px-5 py-3 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <p className="text-emerald-600 text-xs font-semibold uppercase tracking-widest">
            Confirmed
          </p>
        </div>
      </div>
    </main>
  );
}
