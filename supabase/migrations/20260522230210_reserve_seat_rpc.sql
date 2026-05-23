-- =====================================================
-- RESERVE SEAT RPC
-- Prevent Double Booking Race Conditions
-- =====================================================

create or replace function reserve_seat(
    p_seat_id uuid
)
returns boolean
language plpgsql
as
$$
declare
    v_available boolean;
begin

    select is_available
    into v_available
    from seats
    where id = p_seat_id
    for update;

    if not found then
        raise exception 'Seat not found';
    end if;

    if v_available = false then
        return false;
    end if;

    update seats
    set
        is_available = false,
        updated_at = now()
    where id = p_seat_id;

    return true;

end;
$$;