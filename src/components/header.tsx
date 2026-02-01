import Link from 'next/link';
import { Newspaper } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground border-b-4 border-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-accent rounded-md group-hover:bg-accent/90 transition-colors">
              <Newspaper className="h-6 w-6 text-accent-foreground" />
            </div>
            <h1 className="text-2xl md:text-3xl font-headline font-black tracking-tighter uppercase">
              FMC News
            </h1>
          </Link>
          {/* Navigation can be added here if needed */}
        </div>
      </div>
    </header>
  );
}
