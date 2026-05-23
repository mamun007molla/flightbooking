-- =====================================================
-- SEED FLIGHTS
-- =====================================================

insert into flights
(
    flight_no,
    origin,
    destination,
    departs_at,
    arrives_at,
    aircraft_type,
    base_price
)
values

(
'BG101',
'Dhaka',
'Coxs Bazar',
now() + interval '1 day',
now() + interval '1 day 1 hour',
'B737',
6000
),

(
'BG102',
'Dhaka',
'Coxs Bazar',
now() + interval '2 day',
now() + interval '2 day 1 hour',
'B737',
6200
),

(
'BG201',
'Dhaka',
'Chittagong',
now() + interval '1 day',
now() + interval '1 day 45 minute',
'A320',
3500
),

(
'BG202',
'Dhaka',
'Chittagong',
now() + interval '2 day',
now() + interval '2 day 45 minute',
'A320',
3600
),

(
'BG301',
'Dhaka',
'Sylhet',
now() + interval '1 day',
now() + interval '1 day 40 minute',
'ATR72',
2800
),

(
'BG302',
'Dhaka',
'Sylhet',
now() + interval '2 day',
now() + interval '2 day 40 minute',
'ATR72',
3000
),

(
'BG401',
'Dhaka',
'Kolkata',
now() + interval '1 day',
now() + interval '1 day 90 minute',
'A320',
8500
),

(
'BG402',
'Dhaka',
'Kolkata',
now() + interval '2 day',
now() + interval '2 day 90 minute',
'A320',
9000
)

on conflict (flight_no)
do nothing;



-- =====================================================
-- SEED SEATS
-- =====================================================

do
$$
declare
    f record;
    r integer;
    c text;
begin

for f in
select id
from flights
loop

for r in 1..15
loop

foreach c in array
ARRAY['A','B','C','D','E','F']
loop

insert into seats(
    flight_id,
    seat_number,
    class,
    extra_fee
)
values(

    f.id,

    r || c,

    case
        when r <= 2
        then 'first'

        when r <= 5
        then 'business'

        else 'economy'
    end,

    case
        when r <= 2
        then 3000

        when r <= 5
        then 1500

        else 0
    end

)

on conflict (
    flight_id,
    seat_number
)
do nothing;

end loop;
end loop;
end loop;

end;
$$;