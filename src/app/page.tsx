
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold">Flight Management</h1>

        <p>Search, Book and Manage Flights</p>

        <Link href="/search" className="px-4 py-2 border rounded">
          Search Flights
        </Link>
      </div>
      
    </main>
  );
}
