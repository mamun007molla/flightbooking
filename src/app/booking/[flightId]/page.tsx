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
    return <div>Flight not found</div>;
  }

  const seats = await getSeats(flightId);

  return (
    <div className="p-10">
      <h1
        className="
text-3xl
font-bold
mb-6
"
      >
        Select Seat
      </h1>

      <div
        className="
border
rounded
p-4
"
      >
        <h2
          className="
font-bold
text-xl
"
        >
          {flight.flight_no}
        </h2>

        <p>
          {flight.origin}→{flight.destination}
        </p>

        <p>Base Fare: ৳{flight.base_price}</p>
      </div>

      <SeatGrid seats={seats} />
      <SelectedSeat />
    </div>
  );
}
