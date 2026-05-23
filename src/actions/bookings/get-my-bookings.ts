"use server";

import { createClient } from "@/lib/supabase/server";

export async function getMyBookings() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("bookings")
    .select(
      `
        *,
        flights (
          flight_no,
          origin,
          destination,
          departs_at
        ),
        seats (
          seat_number,
          class
        )
      `,
    )
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}
