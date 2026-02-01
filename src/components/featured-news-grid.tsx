import type { NewsArticle } from '@/lib/types';
import Link from 'next/link';
import { ResponsiveImage } from './responsive-image';
import { formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FeaturedNewsGridProps {
  mainStory: NewsArticle;
  secondaryStories: NewsArticle[];
}

export function FeaturedNewsGrid({ mainStory, secondaryStories }: FeaturedNewsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {/* Main Story */}
      <div className="md:col-span-2 lg:col-span-3 group relative overflow-hidden rounded-lg">
        <Link href={`/news/${mainStory.slug}`}>
          <div className="overflow-hidden">
            <ResponsiveImage
              src={mainStory.imageUrl}
              alt={mainStory.title}
              aspectRatio="16/9"
              className="transform transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight font-headline">
              {mainStory.title}
            </h2>
            <p className="text-sm text-gray-300 mt-2">
              {formatDate(mainStory.publicationDate)}
            </p>
          </div>
        </Link>
      </div>

      {/* Secondary Stories */}
      <div className="md:col-span-1 lg:col-span-1 space-y-4">
        {secondaryStories.map(story => (
          <Link key={story.slug} href={`/news/${story.slug}`} className="group flex items-start gap-4 p-2 rounded-lg hover:bg-muted/50">
            <div className="w-24 flex-shrink-0">
              <ResponsiveImage
                src={story.imageUrl}
                alt={story.title}
                aspectRatio="4/3"
                className="rounded-md object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div>
              <h3 className="text-sm font-bold leading-snug group-hover:underline">
                {story.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(story.publicationDate)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
