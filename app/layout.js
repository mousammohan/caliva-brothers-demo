import { Anton, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header, Footer, Popups } from '@/components/chrome';

// Same fonts as the reference site (verified from its CSS variables)
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata = {
  title: 'Caliva Brothers – Streetwear, Watches & Everyday Carry',
  description: 'A considered edit of footwear, watches and everyday carry.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body>
        <Popups />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
