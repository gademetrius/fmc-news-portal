
import Link from 'next/link';
import Image from 'next/image';
import type { NewsArticle } from '@/lib/types';

interface NewsCardProps {
  article: NewsArticle;
  className?: string;
}

export function NewsCard({ article, className }: NewsCardProps) {
  return (
    <Link 
      href={`/noticias/${article.category}/${article.slug}`} 
      className={`group relative block w-full h-full overflow-hidden rounded-lg shadow-lg border-2 border-transparent hover:border-accent transition-all duration-300 ease-in-out transform hover:-translate-y-1 ${className}`}
      aria-label={article.title}
    >
      {/* Image Background */}
      <Image
        src={article.imageUrl}
        alt={article.title}
        layout="fill"
        objectFit="cover"
        quality={90}
        className="transition-transform duration-700 ease-in-out group-hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-end h-full p-4 md:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
          {article.category}
        </p>
        <h3 className="font-headline text-lg md:text-xl font-bold text-white leading-tight line-clamp-3 mb-2 text-shadow-md">
          {article.title}
        </h3>
        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
            <span className="text-accent font-semibold text-sm">
              Ler matéria →
            </span>
        </div>
      </div>
    </Link>
  );
}
