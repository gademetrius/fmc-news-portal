import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer'; // Import the Footer
import { RadioProvider } from '@/context/RadioContext'; // Import the provider
import { RadioPlayer } from '@/components/radio-player'; // This will be the visual player

export const metadata: Metadata = {
  title: 'FMC News Revamp',
  description: 'Your daily source of news, revamped.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Staatliches&family=Archivo:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background">
        {/* Wrap the application with the RadioProvider */}
        <RadioProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer /> {/* Add the Footer component here */}
          
          {/* The visual player is now also inside the provider */}
          <RadioPlayer />
          <Toaster />

        </RadioProvider>
      </body>
    </html>
  );
}
