"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function createFlight(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("flights").insert({
    flight_no: formData.get("flight_no"),

    origin: formData.get("origin"),

    destination: formData.get("destination"),

    departs_at: formData.get("departs_at"),

    arrives_at: formData.get("arrives_at"),

    aircraft_type: formData.get("aircraft_type"),

    base_price: Number(formData.get("base_price")),
  });

  if (error) {
    throw new Error(error.message);
  }

  redirect("/admin/flights");
}
