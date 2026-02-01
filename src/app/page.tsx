import { newsArticles } from '@/lib/news-data';
import { NewsList } from '@/components/news-list';
import { FeaturedNewsCarousel } from '@/components/featured-news-carousel';

export default function Home() {
  const articles = newsArticles.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  
  const featuredArticles = articles.slice(0, 5);
  const otherArticles = articles.slice(5);

  return (
    <>
      <FeaturedNewsCarousel articles={featuredArticles} />
      <NewsList articles={otherArticles} title="More News" />
    </>
  );
}
