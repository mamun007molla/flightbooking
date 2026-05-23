import { create } from "zustand";
import { persist } from "zustand/middleware";

import { Flight, Seat } from "@/types/flight";

type SearchQuery = {
  origin: string;
  destination: string;
  date: string;
  passengers: number;
};

type PassengerForm = {
  fullName: string;
  passportNo: string;
  nationality: string;
  dob: string;
};

interface FlightStore {
  searchQuery: SearchQuery;

  selectedFlight: Flight | null;

  selectedSeat: Seat | null;

  bookingStep: number;

  passengerForm: PassengerForm;

  setSearchQuery: (query: SearchQuery) => void;

  setSelectedFlight: (flight: Flight) => void;

  setSelectedSeat: (seat: Seat) => void;

  setPassengerForm: (form: PassengerForm) => void;

  setBookingStep: (step: number) => void;

  reset: () => void;
}

export const useFlightStore = create<FlightStore>()(
  persist(
    (set) => ({
      searchQuery: {
        origin: "",
        destination: "",
        date: "",
        passengers: 1,
      },

      selectedFlight: null,

      selectedSeat: null,

      bookingStep: 1,

      passengerForm: {
        fullName: "",
        passportNo: "",
        nationality: "",
        dob: "",
      },

      setSearchQuery: (query) =>
        set({
          searchQuery: query,
        }),

      setSelectedFlight: (flight) =>
        set({
          selectedFlight: flight,
        }),

      setSelectedSeat: (seat) =>
        set({
          selectedSeat: seat,
        }),

      setPassengerForm: (form) =>
        set({
          passengerForm: form,
        }),

      setBookingStep: (step) =>
        set({
          bookingStep: step,
        }),

      reset: () =>
        set({
          searchQuery: {
            origin: "",
            destination: "",
            date: "",
            passengers: 1,
          },

          selectedFlight: null,

          selectedSeat: null,

          bookingStep: 1,

          passengerForm: {
            fullName: "",
            passportNo: "",
            nationality: "",
            dob: "",
          },
        }),
    }),
    {
      name: "flight-store",

      partialize: (state) => ({
        searchQuery: state.searchQuery,

        selectedFlight: state.selectedFlight,

        selectedSeat: state.selectedSeat,

        bookingStep: state.bookingStep,

        passengerForm: {
          fullName: state.passengerForm.fullName,

          nationality: state.passengerForm.nationality,

          dob: state.passengerForm.dob,
        },
      }),
    },
  ),
);
