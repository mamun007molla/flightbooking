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
    return <p>Booking not found</p>;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Booking Confirmed ✅</h1>

      <p>PNR: {booking.pnr_code}</p>

      <p>Flight: {booking.flights?.flight_no}</p>

      <p>
        Route: {booking.flights?.origin}
        {" → "}
        {booking.flights?.destination}
      </p>

      <p>Seat: {booking.seats?.seat_number}</p>

      <p>Class: {booking.seats?.class}</p>

      <p>Total: ৳{booking.total_price}</p>
    </main>
  );
}
