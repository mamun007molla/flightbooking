import "./globals.css";

export const metadata = {
  title: "Flight Booking",
  description: "Flight Management Application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
