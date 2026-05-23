"use server";

import { createClient } from "@/lib/supabase/server";

export async function getFlight(flightId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("flights")
    .select("*")
    .eq("id", flightId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
