import CancelBookingButton from "./cancel-booking-button";
import RescheduleButton from "./reschedule-button";

export default function BookingCard({ booking }: { booking: any }) {
  return (
    <div className="border rounded p-4 shadow-sm">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">{booking.flights?.flight_no}</h2>

        <span
          className="
          border
          px-3
          py-1
          rounded
          text-sm
          "
        >
          {booking.status}
        </span>
      </div>

      <div className="mt-4 space-y-2">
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

      {booking.status === "confirmed" && (
        <div className="mt-4 flex gap-2">
          <CancelBookingButton bookingId={booking.id} />

          <RescheduleButton bookingId={booking.id} />
        </div>
      )}
    </div>
  );
}
