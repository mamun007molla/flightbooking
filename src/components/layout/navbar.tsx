import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/actions/auth/logout";

export default async function Navbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <nav className="border-b p-4 flex justify-between">
      <div className="flex gap-4">
        <Link href="/">Home</Link>

        {user && (
          <>
            <Link href="/search">Search</Link>

            <Link href="/my-bookings">My Bookings</Link>
          </>
        )}
      </div>

      <div>
        {user ? (
          <form action={logout}>
            <button>Logout</button>
          </form>
        ) : (
          <Link href="/auth/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
