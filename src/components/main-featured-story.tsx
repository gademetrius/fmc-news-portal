import type { NewsArticle } from '@/lib/types';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ResponsiveImage } from './responsive-image';
import { formatDate } from '@/lib/utils';

interface MainFeaturedStoryProps {
  article: NewsArticle;
}

export function MainFeaturedStory({ article }: MainFeaturedStoryProps) {
  return (
    <Card className="border-none shadow-none overflow-hidden group">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Image Section */}
        <div className="rounded-lg overflow-hidden">
          <Link href={`/news/${article.slug}`} aria-label={article.title}>
            <div className="overflow-hidden rounded-lg">
              <ResponsiveImage
                src={article.imageUrl}
                alt={article.title}
                aspectRatio="16/9"
                className="transform transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            </div>
          </Link>
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold leading-tight">
              <Link href={`/news/${article.slug}`}>{article.title}</Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-lg">
              {/* The summary is created by the scraper, let's use the first 150 chars of body */}
              {article.body.substring(0, 150)}...
            </p>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
              <p className="text-sm text-muted-foreground">
                {formatDate(article.publicationDate)}
              </p>
              <Button asChild>
                <Link href={`/news/${article.slug}`}>Leia mais</Link>
              </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}
