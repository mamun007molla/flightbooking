import BookingCard from "@/components/flight/booking-card";
import { getMyBookings } from "@/actions/bookings/get-my-bookings";

export default async function MyBookingsPage() {
  const bookings = await getMyBookings();

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-1">
          Account
        </p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          My Bookings
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          {bookings.length} booking{bookings.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl px-5 py-12 text-center">
          <p className="text-3xl mb-3">✈</p>
          <p className="text-slate-800 font-semibold mb-1">No bookings yet</p>
          <p className="text-slate-400 text-sm">
            Your flight bookings will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking: any) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </main>
  );
}
