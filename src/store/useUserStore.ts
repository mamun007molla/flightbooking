import { create } from "zustand";
import { persist } from "zustand/middleware";

type Booking = {
  id: string;
  pnr_code: string;
  status: string;
  total_price: number;
};

interface UserStore {
  sessionToken: string | null;

  bookings: Booking[];

  setSessionToken: (token: string | null) => void;

  setBookings: (bookings: Booking[]) => void;

  reset: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      sessionToken: null,

      bookings: [],

      setSessionToken: (token) =>
        set({
          sessionToken: token,
        }),

      setBookings: (bookings) =>
        set({
          bookings,
        }),

      reset: () =>
        set({
          sessionToken: null,

          bookings: [],
        }),
    }),
    {
      name: "user-store",

      partialize: (state) => ({
        sessionToken: state.sessionToken,
      }),
    },
  ),
);
