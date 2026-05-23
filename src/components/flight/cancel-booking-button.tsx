"use client";

import { cancelBooking } from "@/actions/bookings/cancel-booking";
import { useFlightStore } from "@/store/useFlightStore";

export default function CancelBookingButton({
  bookingId,
}: {
  bookingId: string;
}) {
  const reset = useFlightStore((state) => state.reset);

  async function handleCancel() {
    const ok = confirm("Are you sure you want to cancel this booking?");

    if (!ok) {
      return;
    }

    try {
      await cancelBooking(bookingId);

      reset();

      window.location.reload();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Cancellation failed");
    }
  }

  return (
    <button
      onClick={handleCancel}
      className="
        flex items-center gap-1.5
        px-4 py-2 rounded-xl
        text-sm font-semibold tracking-wide
        text-red-500
        border border-red-200
        bg-red-50
        hover:bg-red-500 hover:text-white hover:border-red-500
        transition-all duration-200
      "
    >
      <span>✕</span>
      <span>Cancel</span>
    </button>
  );
}
