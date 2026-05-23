"use server";

import { createClient } from "@/lib/supabase/server";

export async function searchFlights(origin: string, destination: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("flights")
    .select("*")
    .eq("origin", origin)
    .eq("destination", destination)
    .order("departs_at", {
      ascending: true,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
