"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function cancelBooking(bookingId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("cancel_booking", {
    p_booking_id: bookingId,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Cancellation failed");
  }

  revalidatePath("/my-bookings");

  return true;
}
