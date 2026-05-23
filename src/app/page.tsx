import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e293b_0%,_#020617_70%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-800/20 rounded-full blur-3xl" />

      {/* Dashed runway lines */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pb-8 opacity-10">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-1 h-8 bg-white rounded-full" />
        ))}
      </div>

      <div className="relative text-center space-y-6 px-6">
        <p className="text-slate-400 text-[10px] uppercase tracking-[0.4em]">
          ✈ Welcome aboard
        </p>

        <h1 className="text-6xl font-bold text-white tracking-tight leading-tight">
          Flight
          <br />
          Management
        </h1>

        <p className="text-slate-400 text-sm tracking-wide">
          Search, book and manage your flights
        </p>

        <div className="pt-2">
          <Link
            href="/search"
            className="
              inline-flex items-center gap-2
              px-6 py-3 rounded-xl
              bg-white text-slate-900
              text-sm font-bold tracking-wide
              hover:bg-slate-100
              transition-all duration-200
              shadow-lg
            "
          >
            <span>Search Flights</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
