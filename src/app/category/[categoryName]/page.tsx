import { NewsCard } from '@/components/news-card';
import newsData from '@/data/news.json';

export default function CategoryPage({ params }: { params: { categoryName: string } }) {
  const { categoryName } = params;
  const decodedCategoryName = decodeURI(categoryName);

  const filteredNews = newsData.filter(
    (news) => news.category.toLowerCase() === decodedCategoryName.toLowerCase()
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 capitalize">{decodedCategoryName}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredNews.map((news) => (
          <NewsCard key={news.slug} news={news} />
        ))}
      </div>
    </div>
  );
}
