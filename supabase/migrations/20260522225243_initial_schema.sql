-- =====================================================
-- FLIGHTS
-- =====================================================

create table if not exists flights (

    id uuid primary key default gen_random_uuid(),

    flight_no text not null unique,

    origin text not null,

    destination text not null,

    departs_at timestamptz not null,

    arrives_at timestamptz not null,

    aircraft_type text not null,

    status text not null default 'scheduled',

    base_price numeric(10,2) not null,

    created_at timestamptz default now(),

    updated_at timestamptz default now()
);



-- =====================================================
-- SEATS
-- =====================================================

create table if not exists seats (

    id uuid primary key default gen_random_uuid(),

    flight_id uuid not null
    references flights(id)
    on delete cascade,

    seat_number text not null,

    class text not null
    check (
        class in (
            'economy',
            'business',
            'first'
        )
    ),

    is_available boolean default true,

    extra_fee numeric(10,2) default 0,

    created_at timestamptz default now(),

    updated_at timestamptz default now(),

    unique(
        flight_id,
        seat_number
    )
);



-- =====================================================
-- BOOKINGS
-- =====================================================

create table if not exists bookings (

    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
    references auth.users(id)
    on delete cascade,

    flight_id uuid not null
    references flights(id)
    on delete cascade,

    seat_id uuid not null
    references seats(id)
    on delete cascade,

    status text not null default 'confirmed'
    check (
        status in (
            'confirmed',
            'rescheduled',
            'cancelled'
        )
    ),

    booked_at timestamptz default now(),

    total_price numeric(10,2) not null,

    pnr_code text not null unique,

    created_at timestamptz default now(),

    updated_at timestamptz default now()
);



-- =====================================================
-- PASSENGERS
-- =====================================================

create table if not exists passengers (

    id uuid primary key default gen_random_uuid(),

    booking_id uuid not null
    references bookings(id)
    on delete cascade,

    full_name text not null,

    passport_no text not null,

    nationality text not null,

    dob date not null,

    created_at timestamptz default now(),

    updated_at timestamptz default now()
);



-- =====================================================
-- RESCHEDULES
-- =====================================================

create table if not exists reschedules (

    id uuid primary key default gen_random_uuid(),

    booking_id uuid not null
    references bookings(id)
    on delete cascade,

    old_flight_id uuid not null
    references flights(id),

    new_flight_id uuid not null
    references flights(id),

    requested_at timestamptz default now(),

    fee_charged numeric(10,2) default 0,

    created_at timestamptz default now()
);



-- =====================================================
-- INDEXES
-- =====================================================

create index if not exists idx_flights_route
on flights(origin,destination);

create index if not exists idx_flights_departure
on flights(departs_at);

create index if not exists idx_seats_flight
on seats(flight_id);

create index if not exists idx_bookings_user
on bookings(user_id);

create index if not exists idx_bookings_flight
on bookings(flight_id);

create index if not exists idx_passengers_booking
on passengers(booking_id);

create index if not exists idx_reschedules_booking
on reschedules(booking_id);