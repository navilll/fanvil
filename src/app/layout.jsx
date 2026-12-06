import BootstrapInit from "@/helper/BootstrapInit";
import RouteScrollToTop from "@/helper/RouteScrollToTop";
import "./font.css";
import "./globals.scss";
import "./fanvil.css";
import "./home.css";
import PhosphorIconInit from "@/helper/PhosphorIconInit";

export const metadata = {
  title: "MarketPro | Fanvil Communication Products",
  description:
    "Explore Fanvil business IP phones, SIP intercoms, video door phones and connected communication solutions at MarketPro.",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body suppressHydrationWarning={true}>
        <BootstrapInit />
        <PhosphorIconInit />
        <RouteScrollToTop />
        {children}
      </body>
    </html>
  );
}
