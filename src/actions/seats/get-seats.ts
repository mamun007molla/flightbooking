"use server";

import { createClient } from "@/lib/supabase/server";

export async function getSeats(flightId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("seats")
    .select("*")
    .eq("flight_id", flightId);

  if (error) {
    throw new Error(error.message);
  }

  return (
    data?.sort((a, b) => {
      const rowA = parseInt(a.seat_number.match(/\d+/)?.[0] || "0");

      const rowB = parseInt(b.seat_number.match(/\d+/)?.[0] || "0");

      if (rowA !== rowB) {
        return rowA - rowB;
      }

      const letterA = a.seat_number.replace(/\d+/g, "");

      const letterB = b.seat_number.replace(/\d+/g, "");

      return letterA.localeCompare(letterB);
    }) || []
  );
}
