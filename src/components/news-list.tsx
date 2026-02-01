"use client";

import { useState, useMemo } from 'react';
import type { NewsArticle, NewsCategory } from '@/lib/types';
import { Search, MapPin, Landmark, Palette, Calendar, Radio } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { NewsCard } from '@/components/news-card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

const categoryIcons: Record<NewsCategory, React.ElementType> = {
  Politics: Landmark,
  Local: MapPin,
  Culture: Palette,
  Events: Calendar,
  Radio: Radio,
};

const categories: NewsCategory[] = ['Politics', 'Local', 'Culture', 'Events', 'Radio'];

interface NewsListProps {
  articles: NewsArticle[];
  title?: string;
}

export function NewsList({ articles, title = "All News" }: NewsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | null>(null);

  const filteredArticles = useMemo(() => {
    return articles
      .filter(article => {
        const matchesCategory = selectedCategory ? article.category === selectedCategory : true;
        const matchesSearch = searchTerm
          ? article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.body.toLowerCase().includes(searchTerm.toLowerCase())
          : true;
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  }, [articles, searchTerm, selectedCategory]);

  const getImage = (imageId: string): ImagePlaceholder | undefined => {
    return PlaceHolderImages.find(img => img.id === imageId);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-3xl font-headline font-bold">{title}</h2>
          <div className="relative md:w-1/2 lg:w-1/3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search in this section..."
              className="pl-10 w-full text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search for news"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? 'default' : 'secondary'}
            onClick={() => setSelectedCategory(null)}
            className="rounded-none"
          >
            All
          </Button>
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            return (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-none"
              >
                <Icon className="mr-2 h-4 w-4" />
                {category}
              </Button>
            );
          })}
        </div>
      </div>
      
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredArticles.map((article) => {
            const image = getImage(article.imageId);
            return image ? <NewsCard key={article.id} article={article} image={image} /> : null;
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline font-bold mb-2">No Articles Found</h2>
          <p className="text-muted-foreground">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  );
}
