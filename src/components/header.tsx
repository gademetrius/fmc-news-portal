
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import newsData from '@/data/news_adjusted.json';
import { useRadio } from '@/context/RadioContext'; // Import the hook
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

// --- Minimalist Icons for the radio button ---
const PlayIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M4.018 14.386L14.75 8.16l-10.732-6.226v12.452z"></path>
  </svg>
);

const PauseIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M5 16h3V4H5v12zm7-12v12h3V4h-3z"></path>
  </svg>
);

// Separate component for the radio button for clarity
function HeaderRadioButton() {
  const { isPlaying, togglePlayPause } = useRadio();

  return (
    <button
        onClick={togglePlayPause}
        className="flex items-center gap-2 text-sm font-medium text-primary-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-md px-3 py-2"
        aria-label={isPlaying ? "Pausar Rádio" : "Tocar Rádio Ao Vivo"}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
        <span className="hidden sm:inline">Rádio Ao Vivo</span>
      </button>
  );
}

const staticMenuItems = [
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/programacao', label: 'Programação' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/equipe', label: 'Equipe' },
  { href: '/contato', label: 'Contato' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNewsOpen, setIsMobileNewsOpen] = useState(false);

  const categories = [...new Set(newsData.map((news) => news.category))].sort();

  return (
    <header className="bg-primary text-primary-foreground border-b-4 border-accent sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center gap-3 group">
            <Image src="/logo.png" alt="Formando Mentes Coletivas" width={90} height={20} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Use the new header button component */}
            <HeaderRadioButton />
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-primary-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent rounded-md p-1"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex justify-center bg-secondary text-secondary-foreground py-2">
        <ul className="flex items-center justify-center gap-6 font-medium">
          <li>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 py-2 hover:text-accent transition-colors duration-300 uppercase text-sm tracking-wider focus:outline-none">
                Notícias <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-secondary text-secondary-foreground border-primary/20">
                {categories.map((category) => (
                  <DropdownMenuItem key={category} asChild>
                    <Link href={`/noticias/${encodeURIComponent(category)}`}>{category}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
          {staticMenuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="py-2 hover:text-accent transition-colors duration-300 uppercase text-sm tracking-wider"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu (Drawer) */}
      {isMenuOpen && (
        <div className="md:hidden bg-secondary text-secondary-foreground shadow-lg">
          <nav className="container mx-auto px-4 pt-2 pb-4">
            <ul className="flex flex-col gap-2">
              <Collapsible onOpenChange={setIsMobileNewsOpen} open={isMobileNewsOpen}>
                <CollapsibleTrigger className="flex justify-center items-center w-full py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 uppercase text-sm tracking-wider font-medium">
                  Notícias <ChevronDown className={`h-4 w-4 ml-1 transition-transform ${isMobileNewsOpen ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2 flex flex-col items-center gap-2">
                  {categories.map((category) => (
                    <li key={category} className="w-full">
                      <Link
                        href={`/noticias/${encodeURIComponent(category)}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="block py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 text-sm"
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {staticMenuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 uppercase text-sm tracking-wider font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
