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
        border
        px-3
        py-1
        rounded
      "
    >
      Cancel
    </button>
  );
}
