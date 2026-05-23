import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/actions/auth/logout";

export default async function Navbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <nav className="border-b border-slate-200 bg-white px-6 py-3 flex justify-between items-center">
      {/* Left */}
      <div className="flex items-center gap-6">
        <Link
          href="/"
          className="text-slate-900 font-bold text-sm tracking-widest uppercase"
        >
          ✈ SkyBook
        </Link>

        {user && (
          <div className="flex items-center gap-1">
            <Link
              href="/search"
              className="text-slate-500 hover:text-slate-900 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-all duration-150"
            >
              Search
            </Link>

            <Link
              href="/my-bookings"
              className="text-slate-500 hover:text-slate-900 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-all duration-150"
            >
              My Bookings
            </Link>
          </div>
        )}
      </div>

      {/* Right */}
      <div>
        {user ? (
          <form action={logout}>
            <button
              className="
                flex items-center gap-1.5
                px-4 py-2 rounded-xl
                text-sm font-semibold tracking-wide
                text-slate-600
                border border-slate-200
                bg-slate-50
                hover:bg-red-500 hover:text-white hover:border-red-500
                transition-all duration-200
              "
            >
              <span>→</span>
              <span>Logout</span>
            </button>
          </form>
        ) : (
          <Link
            href="/auth/login"
            className="
              px-4 py-2 rounded-xl
              bg-slate-900 text-white
              text-sm font-semibold tracking-wide
              hover:bg-slate-700
              transition-all duration-200
            "
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
