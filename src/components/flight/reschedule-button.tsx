"use client";

import { useRouter } from "next/navigation";

export default function RescheduleButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/reschedule/${bookingId}`)}
      className="
        flex items-center gap-1.5
        px-4 py-2 rounded-xl
        text-sm font-semibold tracking-wide
        text-slate-600
        border border-slate-200
        bg-slate-50
        hover:bg-slate-900 hover:text-white hover:border-slate-900
        transition-all duration-200
      "
    >
      <span>↺</span>
      <span>Reschedule</span>
    </button>
  );
}
