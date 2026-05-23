"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SeatRealtime({
  flightId,
  refreshSeats,
}: {
  flightId: string;
  refreshSeats: () => void;
}) {
  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel(`seats-${flightId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "seats",
          filter: `flight_id=eq.${flightId}`,
        },
        () => {
          refreshSeats();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [flightId, refreshSeats]);

  return null;
}
