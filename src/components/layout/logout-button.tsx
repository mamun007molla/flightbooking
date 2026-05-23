"use client";

import { logout } from "@/actions/auth/logout";
import { useFlightStore } from "@/store/useFlightStore";
import { useUserStore } from "@/store/useUserStore";

export default function LogoutButton() {
  const resetFlightStore = useFlightStore((state) => state.reset);

  const resetUserStore = useUserStore((state) => state.reset);

  async function handleLogout() {
    resetFlightStore();

    resetUserStore();

    await logout();
  }

  return (
    <button
      onClick={handleLogout}
      className="
        flex items-center gap-1.5
        px-4 py-2 rounded-xl
        text-sm font-semibold tracking-wide
        text-slate-600
        border border-slate-200
        bg-slate-50
        hover:bg-red-500 hover:text-white hover:border-red-500
        transition-all duration-200
      "
    >
      <span>→</span>
      <span>Logout</span>
    </button>
  );
}
