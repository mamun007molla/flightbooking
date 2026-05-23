import { login } from "@/actions/auth/login";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e293b_0%,_#020617_70%)]" />

      <div className="relative w-full max-w-md px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.4em] mb-3">
            ✈ SkyBook
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome Back
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Sign in to manage your bookings
          </p>
        </div>

        <form
          action={login}
          className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="px-6 pt-6 pb-4 space-y-3">
            {/* Email */}
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
              <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="w-full bg-transparent text-white text-sm font-semibold placeholder:text-slate-600 outline-none"
              />
            </div>

            {/* Password */}
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-slate-400 transition-colors">
              <label className="text-slate-400 text-[10px] uppercase tracking-widest block mb-1">
                Password
              </label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="w-full bg-transparent text-white text-sm font-semibold placeholder:text-slate-600 outline-none"
              />
            </div>
          </div>

          {/* Perforation */}
          <div className="relative flex items-center">
            <div className="w-4 h-4 rounded-full bg-slate-950 -ml-2 z-10" />
            <div className="flex-1 border-t-2 border-dashed border-white/10 mx-1" />
            <div className="w-4 h-4 rounded-full bg-slate-950 -mr-2 z-10" />
          </div>

          <div className="px-6 py-4">
            <button
              type="submit"
              className="
                w-full py-3 rounded-xl
                bg-white text-slate-900
                text-sm font-bold tracking-wide
                hover:bg-slate-100
                transition-all duration-200
              "
            >
              Sign In →
            </button>
          </div>
        </form>

        {/* Sign up link */}
        <p className="text-center text-slate-500 text-sm mt-6">
          Don't have an account?{" "}
          <Link
            href="/auth/signup"
            className="text-white font-semibold hover:text-slate-300 transition-colors"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
