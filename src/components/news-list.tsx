import type { NewsArticle } from '@/lib/types';
import { NewsCard } from '@/components/news-card';

interface NewsListProps {
  articles: NewsArticle[];
  title?: string;
}

export function NewsList({ articles, title = "Todas as Notícias" }: NewsListProps) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h2 className="text-3xl font-headline font-bold mb-8">{title}</h2>
      
      {articles.length > 0 ? (
        // Responsive grid: 1 col on mobile, 2 on tablet, 3 on desktop
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline font-bold mb-2">Nenhum Artigo Encontrado</h2>
          <p className="text-muted-foreground">No momento não há artigos para exibir.</p>
        </div>
      )}
    </div>
  );
}
