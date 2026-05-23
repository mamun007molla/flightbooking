-- =====================================================
-- PREVENT CANCELLATION WITHIN 2 HOURS
-- =====================================================

create or replace function prevent_late_cancellation()
returns trigger
language plpgsql
as
$$
declare
    v_departure_time timestamptz;
begin

    -- only check when cancelling

    if new.status = 'cancelled'
       and old.status <> 'cancelled'
    then

        select departs_at
        into v_departure_time
        from flights
        where id = old.flight_id;

        if v_departure_time <= now() + interval '2 hours'
        then
            raise exception
            'Cannot cancel booking within 2 hours of departure';
        end if;

    end if;

    return new;
end;
$$;



drop trigger if exists booking_cancel_guard
on bookings;



create trigger booking_cancel_guard

before update

on bookings

for each row

execute function
prevent_late_cancellation();