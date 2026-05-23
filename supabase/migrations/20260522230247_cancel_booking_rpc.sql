-- =====================================================
-- CANCEL BOOKING RPC
-- Cancel Booking + Release Seat Atomically
-- =====================================================

create or replace function cancel_booking(
    p_booking_id uuid
)
returns boolean
language plpgsql
as
$$
declare
    v_seat_id uuid;
begin

    select seat_id
    into v_seat_id
    from bookings
    where id = p_booking_id;

    if not found then
        raise exception 'Booking not found';
    end if;

    update bookings
    set
        status = 'cancelled',
        updated_at = now()
    where id = p_booking_id;

    update seats
    set
        is_available = true,
        updated_at = now()
    where id = v_seat_id;

    return true;

end;
$$;