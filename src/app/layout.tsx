import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/header';
import { RadioPopup } from '@/components/radio-popup';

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
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&family=Roboto:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-primary text-primary-foreground mt-auto py-6">
          <div className="container mx-auto text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} FMC News. All Rights Reserved.</p>
          </div>
        </footer>
        <RadioPopup />
        <Toaster />
      </body>
    </html>
  );
}
