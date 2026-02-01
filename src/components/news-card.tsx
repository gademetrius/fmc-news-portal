import Link from 'next/link';
import Image from 'next/image';
import type { NewsArticle } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface NewsCardProps {
  article: NewsArticle;
  image: ImagePlaceholder;
}

export function NewsCard({ article, image }: NewsCardProps) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <Card className="transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/20 flex flex-col md:flex-row md:items-start overflow-hidden">
        <div className="md:w-1/3 lg:w-1/4 w-full">
          <div className="relative aspect-video w-full">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          </div>
        </div>
        <div className="flex flex-col flex-grow p-4 md:p-6 md:w-2/3 lg:w-3/4">
          <Badge variant="secondary" className="mb-2 self-start bg-accent/20 text-accent-foreground">{article.category}</Badge>
          <CardTitle className="font-headline text-xl lg:text-2xl leading-tight mb-2 line-clamp-2">
            {article.title}
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">
            {article.body}
          </p>
          <div className="text-sm text-muted-foreground">
            <p>{format(new Date(article.publicationDate), 'MMMM d, yyyy')}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
