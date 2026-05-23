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
    <main className="p-10">
      <ConfirmBooking flightId={params.flightId || ""} />
    </main>
  );
}
