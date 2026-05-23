import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserStore {
  session: any;

  bookings: any[];

  setSession: (session: any) => void;

  setBookings: (bookings: any[]) => void;

  clear: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      session: null,

      bookings: [],

      setSession: (session) =>
        set({
          session,
        }),

      setBookings: (bookings) =>
        set({
          bookings,
        }),

      clear: () =>
        set({
          session: null,
          bookings: [],
        }),
    }),
    {
      name: "user-store",

      partialize: (state) => ({
        session: state.session,
      }),
    },
  ),
);
