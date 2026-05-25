import "../globals.css";
import { Navbar1 } from "@/components/navbar-01";
import { Footer4 } from "@/components/footer-04";

export const metadata = {
  title: "Coastal Handyman Services",
  description: "Handyman demo website for residential repair, maintenance, painting, flooring, carpentry, safety, doors, and windows services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar1 />
        {children}
        <Footer4 />
      </body>
    </html>
  );
}
