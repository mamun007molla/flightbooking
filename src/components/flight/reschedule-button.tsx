"use client";

import { useRouter } from "next/navigation";

export default function RescheduleButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/reschedule/${bookingId}`)}
      className="
        border
        px-3
        py-1
        rounded
      "
    >
      Reschedule
    </button>
  );
}
