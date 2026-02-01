import type { NewsArticle } from '@/lib/types';
import Link from 'next/link';
import { Newspaper } from 'lucide-react';

interface BreakingNewsTickerProps {
  articles: NewsArticle[];
}

// We take the 10 most recent articles for the ticker
const TICKER_TAPE_COUNT = 10;

export function BreakingNewsTicker({ articles }: BreakingNewsTickerProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  // Duplicate the articles to create a seamless looping effect
  const tickerArticles = articles.slice(0, TICKER_TAPE_COUNT);
  const extendedArticles = [...tickerArticles, ...tickerArticles];

  return (
    <div className="bg-primary text-primary-foreground relative flex h-10 w-full items-center justify-center overflow-hidden">
      <div className="bg-primary-dark absolute left-0 z-10 flex h-full w-auto items-center whitespace-nowrap px-4 font-headline text-sm font-bold">
        <Newspaper className="mr-2 h-5 w-5" />
        <span>ÚLTIMAS NOTÍCIAS</span>
      </div>
      <div className="animate-marquee flex justify-start">
        {extendedArticles.map((article, index) => (
          <Link
            key={`${article.slug}-${index}`}
            href={`/news/${article.slug}`}
            className="mx-6 flex-shrink-0 whitespace-nowrap text-sm font-medium transition-transform duration-200 hover:scale-105 hover:underline"
          >
            {article.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
