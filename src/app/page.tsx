import { getArticles } from '@/lib/api';
import { NewsList } from '@/components/news-list';
import { FeaturedNewsCarousel } from '@/components/featured-news-carousel';

export default async function Home() {
  const articles = await getArticles();
  
  const featuredArticles = articles.slice(0, 5);
  const otherArticles = articles.slice(5);

  return (
    <>
      <FeaturedNewsCarousel articles={featuredArticles} />
      <NewsList articles={otherArticles} title="More News" />
    </>
  );
}
