"use client";

import { useRouter } from "next/navigation";
import { useFlightStore } from "@/store/useFlightStore";

export default function PassengerForm() {
  const router = useRouter();

  const passengerForm = useFlightStore((state) => state.passengerForm);

  const setPassengerForm = useFlightStore((state) => state.setPassengerForm);

  const seat = useFlightStore((state) => state.selectedSeat);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    router.push(`/confirm-booking?flightId=${seat?.flight_id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <input
        required
        placeholder="Full Name"
        className="border p-2 w-full"
        value={passengerForm.fullName}
        onChange={(e) =>
          setPassengerForm({
            ...passengerForm,
            fullName: e.target.value,
          })
        }
      />

      <input
        required
        placeholder="Passport Number"
        className="border p-2 w-full"
        value={passengerForm.passportNo}
        onChange={(e) =>
          setPassengerForm({
            ...passengerForm,
            passportNo: e.target.value,
          })
        }
      />

      <input
        required
        placeholder="Nationality"
        className="border p-2 w-full"
        value={passengerForm.nationality}
        onChange={(e) =>
          setPassengerForm({
            ...passengerForm,
            nationality: e.target.value,
          })
        }
      />

      <input
        required
        type="date"
        className="border p-2 w-full"
        value={passengerForm.dob}
        onChange={(e) =>
          setPassengerForm({
            ...passengerForm,
            dob: e.target.value,
          })
        }
      />

      <button type="submit" className="px-4 py-2 border rounded">
        Continue
      </button>
    </form>
  );
}
