import Link from 'next/link';
import Image from 'next/image';
import type { NewsArticle } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface NewsCardProps {
  article: NewsArticle;
  image: ImagePlaceholder;
}

export function NewsCard({ article, image }: NewsCardProps) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4 md:p-6">
          <Badge variant="secondary" className="mb-2 bg-accent/20 text-accent-foreground">{article.category}</Badge>
          <CardTitle className="font-headline text-xl lg:text-2xl leading-tight line-clamp-3">
            {article.title}
          </CardTitle>
        </CardContent>
        <CardFooter className="p-4 md:p-6 pt-0 text-sm text-muted-foreground">
          <p>{format(new Date(article.publicationDate), 'MMMM d, yyyy')}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
