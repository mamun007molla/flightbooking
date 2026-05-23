import "./globals.css";
import Navbar from "@/components/layout/navbar";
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
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
