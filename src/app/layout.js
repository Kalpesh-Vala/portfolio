import localFont from 'next/font/local';
import { ThemeProvider } from 'next-themes';
import { profile } from '@/data/portfolio';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './globals.css';

const geist = localFont({
  src: './fonts/geist-latin.woff2',
  weight: '100 900',
  variable: '--font-geist',
  display: 'swap',
});
const title = `${profile.name} | Software Engineer`;

export const metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title,
    description: profile.description,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Kalpesh Vala, Software Engineer' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geist.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a className="skip-link" href="#main">Skip to content</a>
          <span id="new-tab-hint" hidden>Opens in a new tab</span>
          <Navbar name={profile.name} />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
