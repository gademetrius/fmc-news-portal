
import { getArticles } from '@/lib/api';
import { NewsList } from '@/components/news-list';
import { FeaturedNewsCarousel } from '@/components/featured-news-carousel';
import { BreakingNewsTicker } from '@/components/breaking-news-ticker';
import { Separator } from '@/components/ui/separator';
import Sidebar from '@/components/ui/sidebar';

export default async function Home() {
  const articles = await getArticles();

  if (articles.length < 5) {
    return (
      <div className="text-center py-12">
        <p>Não há notícias suficientes para exibir a página.</p>
      </div>
    );
  }

  const featuredArticles = articles.slice(0, 5);
  const otherArticles = articles.slice(5);

  return (
    <div className="space-y-8">
      <BreakingNewsTicker articles={articles} />
      <FeaturedNewsCarousel articles={featuredArticles} />
      <Separator className="my-8" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row">
        <div className="w-full md:w-2/3 lg:w-3/4 pr-4">
          <NewsList articles={otherArticles} title="Últimas Notícias" />
        </div>
        <Sidebar />
      </div>
    </div>
  );
}
