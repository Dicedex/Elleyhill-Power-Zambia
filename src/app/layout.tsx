import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})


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
      {/* Body section with font and antialiasing styles */}
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-body antialiased`}>
        {/* Render children components */}
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
