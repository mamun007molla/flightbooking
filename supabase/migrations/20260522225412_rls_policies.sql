-- =====================================================
-- ENABLE RLS
-- =====================================================

alter table flights
enable row level security;

alter table seats
enable row level security;

alter table bookings
enable row level security;

alter table passengers
enable row level security;

alter table reschedules
enable row level security;



-- =====================================================
-- FLIGHTS
-- PUBLIC READ
-- =====================================================

create policy "public_read_flights"

on flights

for select

using (
 true
);



-- =====================================================
-- SEATS
-- PUBLIC READ
-- =====================================================

create policy "public_read_seats"

on seats

for select

using (
 true
);



-- =====================================================
-- BOOKINGS
-- USER CAN READ OWN BOOKINGS
-- =====================================================

create policy "read_own_bookings"

on bookings

for select

using (

 auth.uid() = user_id

);



-- =====================================================
-- BOOKINGS
-- USER CAN CREATE OWN BOOKINGS
-- =====================================================

create policy "insert_own_booking"

on bookings

for insert

with check (

 auth.uid() = user_id

);



-- =====================================================
-- BOOKINGS
-- USER CAN UPDATE OWN BOOKINGS
-- =====================================================

create policy "update_own_booking"

on bookings

for update

using (

 auth.uid() = user_id

);



-- =====================================================
-- BOOKINGS
-- USER CAN DELETE OWN BOOKINGS
-- =====================================================

create policy "delete_own_booking"

on bookings

for delete

using (

 auth.uid() = user_id

);



-- =====================================================
-- PASSENGERS
-- VIEW OWN PASSENGERS
-- =====================================================

create policy "read_own_passengers"

on passengers

for select

using (

 exists (

  select 1

  from bookings

  where bookings.id = passengers.booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- PASSENGERS
-- INSERT OWN PASSENGERS
-- =====================================================

create policy "insert_own_passengers"

on passengers

for insert

with check (

 exists (

  select 1

  from bookings

  where bookings.id = booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- PASSENGERS
-- UPDATE OWN PASSENGERS
-- =====================================================

create policy "update_own_passengers"

on passengers

for update

using (

 exists (

  select 1

  from bookings

  where bookings.id = passengers.booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- PASSENGERS
-- DELETE OWN PASSENGERS
-- =====================================================

create policy "delete_own_passengers"

on passengers

for delete

using (

 exists (

  select 1

  from bookings

  where bookings.id = passengers.booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- RESCHEDULES
-- READ OWN RESCHEDULES
-- =====================================================

create policy "read_own_reschedules"

on reschedules

for select

using (

 exists (

  select 1

  from bookings

  where bookings.id = reschedules.booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- RESCHEDULES
-- INSERT OWN RESCHEDULES
-- =====================================================

create policy "insert_own_reschedules"

on reschedules

for insert

with check (

 exists (

  select 1

  from bookings

  where bookings.id = booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- RESCHEDULES
-- UPDATE OWN RESCHEDULES
-- =====================================================

create policy "update_own_reschedules"

on reschedules

for update

using (

 exists (

  select 1

  from bookings

  where bookings.id = reschedules.booking_id

  and bookings.user_id = auth.uid()

 )

);



-- =====================================================
-- RESCHEDULES
-- DELETE OWN RESCHEDULES
-- =====================================================

create policy "delete_own_reschedules"

on reschedules

for delete

using (

 exists (

  select 1

  from bookings

  where bookings.id = reschedules.booking_id

  and bookings.user_id = auth.uid()

 )

);