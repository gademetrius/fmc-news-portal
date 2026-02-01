
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const socialLinks = [
  { href: 'https://www.youtube.com/@fmccomunicacoes3161', icon: <Youtube className="h-6 w-6" />, label: 'Youtube' },
  { href: 'https://www.instagram.com/fmc_comunica/', icon: <Instagram className="h-6 w-6" />, label: 'Instagram' },
  { href: 'https://www.facebook.com/fmc.comunica', icon: <Facebook className="h-6 w-6" />, label: 'Facebook' },
  { href: 'https://twitter.com/fmc_comunica', icon: <Twitter className="h-6 w-6" />, label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-12 border-t border-neutral-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center sm:text-left text-sm">
            © FMC Comunica - Web Rádio+ Portal+ Notícias de Bauru e Região - Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a 
                key={social.href} 
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={social.label}
                className="hover:text-accent transition-colors duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
