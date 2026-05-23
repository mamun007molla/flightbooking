import ConfirmBooking from "@/components/flight/confirm-booking";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    flightId?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen px-6 py-10 max-w-2xl mx-auto">
      <ConfirmBooking flightId={params.flightId || ""} />
    </main>
  );
}
