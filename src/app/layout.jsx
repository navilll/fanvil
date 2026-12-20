import './globals.css';
import { Shell } from '@/components/Shell';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata = {
  title: 'Fanvil | IP Phones, Intercoms & Communication Solutions',
  description: 'Explore Fanvil business IP phones, SIP intercoms, video door phones, gateways and headsets.',
  icons: {
    icon: '/assets/images/logo/favicon.ico',
    apple: '/assets/images/logo/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
