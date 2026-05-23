export type Flight = {
  id: string;

  flight_no: string;

  origin: string;

  destination: string;

  departs_at: string;

  arrives_at: string;

  aircraft_type: string;

  base_price: number;
};

export type Seat = {
  id: string;
  
  seat_number: string;

  class: "economy" | "business" | "first";

  is_available: boolean;

  extra_fee: number;

  optimistic?: boolean;
};
