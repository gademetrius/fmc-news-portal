import { newsArticles } from '@/lib/news-data';
import { NewsList } from '@/components/news-list';

export default function Home() {
  // In a real app, you would fetch this data from an API
  const articles = newsArticles;

  return (
    <NewsList articles={articles} />
  );
}
