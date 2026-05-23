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
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Reschedule Booking</h1>

      <div className="space-y-4">
        {flights.map((flight: any) => (
          <form
            key={flight.id}
            action={async () => {
              "use server";

              await rescheduleBooking(bookingId, flight.id);
            }}
          >
            <div className="border p-4 rounded">
              <h2 className="font-bold">{flight.flight_no}</h2>

              <p>
                {flight.origin}
                {" → "}
                {flight.destination}
              </p>

              <p>{new Date(flight.departs_at).toLocaleString()}</p>

              <p>৳{flight.base_price}</p>

              <button
                className="
                    mt-3
                    border
                    px-3
                    py-1
                    rounded
                  "
              >
                Select Flight
              </button>
            </div>
          </form>
        ))}
      </div>
    </main>
  );
}
