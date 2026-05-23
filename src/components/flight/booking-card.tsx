import CancelBookingButton from "./cancel-booking-button";
import RescheduleButton from "./reschedule-button";

export default function BookingCard({ booking }: { booking: any }) {
  return (
    <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 max-w-md w-full font-mono">
      {/* Header strip */}
      <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-0.5">
            Flight
          </p>
          <h2 className="text-white text-2xl font-bold tracking-tight">
            {booking.flights?.flight_no}
          </h2>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${
            booking.status === "confirmed"
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              : booking.status === "cancelled"
                ? "bg-red-500/10 text-red-400 border-red-500/30"
                : "bg-amber-500/10 text-amber-400 border-amber-500/30"
          }`}
        >
          {booking.status}
        </span>
      </div>

      {/* Route banner */}
      <div className="bg-slate-800 px-6 py-3 flex items-center justify-between">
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

      {/* Perforation divider */}
      <div className="relative flex items-center">
        <div className="w-5 h-5 rounded-full bg-slate-100 -ml-2.5 border border-slate-100 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-slate-200 mx-1" />
        <div className="w-5 h-5 rounded-full bg-slate-100 -mr-2.5 border border-slate-100 z-10" />
      </div>

      {/* Details grid */}
      <div className="px-6 py-5 grid grid-cols-2 gap-x-6 gap-y-4">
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
            PNR
          </p>
          <p className="text-slate-800 text-sm font-semibold tracking-widest">
            {booking.pnr_code}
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
      </div>

      {/* Price footer */}
      <div className="mx-6 mb-5 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 flex justify-between items-center">
        <p className="text-slate-400 text-[10px] uppercase tracking-widest">
          Total Fare
        </p>
        <p className="text-slate-900 text-lg font-bold">
          ৳{booking.total_price}
        </p>
      </div>

      {/* Actions */}
      {booking.status === "confirmed" && (
        <div className="px-6 pb-5 flex gap-3">
          <CancelBookingButton bookingId={booking.id} />
          <RescheduleButton bookingId={booking.id} />
        </div>
      )}
    </div>
  );
}
