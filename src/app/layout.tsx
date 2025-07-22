import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

// Metadata for the page
export const metadata: Metadata = {
  title: 'Elleyhill Calculator',
  description: 'Calculate your solar power needs with Elleyhill',
  icons: {
    icon: '/favicon.png',
  },
};

// Root layout component
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // HTML document with language and hydration warning suppressed
    <html lang="en" suppressHydrationWarning>
      {/* Head section */}
      <head>
        {/* Preconnecting to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Linking to Google Fonts stylesheets */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      {/* Body section with font and antialiasing styles */}
      <body className="font-body antialiased">
        {/* Render children components */}
        {children}
        {/* Toaster component for displaying notifications */}
        <Toaster />
      </body>
    </html>
  );
}
