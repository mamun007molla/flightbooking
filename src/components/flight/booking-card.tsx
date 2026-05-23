export default function BookingCard({ booking }: { booking: any }) {
  return (
    <div className="border rounded p-4 shadow-sm">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">{booking.flights?.flight_no}</h2>

        <span className="text-sm border px-2 py-1 rounded">
          {booking.status}
        </span>
      </div>

      <div className="mt-3 space-y-1">
        <p>
          <strong>Route:</strong> {booking.flights?.origin}
          {" → "}
          {booking.flights?.destination}
        </p>

        <p>
          <strong>Departure:</strong>{" "}
          {new Date(booking.flights?.departs_at).toLocaleString()}
        </p>

        <p>
          <strong>Seat:</strong> {booking.seats?.seat_number}
        </p>

        <p>
          <strong>Class:</strong> {booking.seats?.class}
        </p>

        <p>
          <strong>PNR:</strong> {booking.pnr_code}
        </p>

        <p>
          <strong>Total:</strong> ৳{booking.total_price}
        </p>
      </div>
    </div>
  );
}
