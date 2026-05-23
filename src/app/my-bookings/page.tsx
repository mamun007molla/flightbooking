import BookingCard from "@/components/flight/booking-card";
import { getMyBookings } from "@/actions/bookings/get-my-bookings";

export default async function MyBookingsPage() {
  const bookings = await getMyBookings();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="border rounded p-4">No bookings found.</div>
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
