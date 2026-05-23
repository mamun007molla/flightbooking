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
    <button onClick={handleLogout} className="border px-3 py-1 rounded">
      Logout
    </button>
  );
}
