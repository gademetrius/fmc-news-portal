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
    <Link href={`/news/${article.slug}`} className="group block h-full">
      <Card className="transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/20 flex flex-col h-full overflow-hidden">
        <div className="relative aspect-video w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={image.imageHint}
          />
        </div>
        <div className="flex flex-col flex-grow p-3">
          <Badge variant="secondary" className="mb-1 self-start bg-accent/20 text-accent-foreground text-xs">{article.category}</Badge>
          <CardTitle className="font-headline text-base font-bold leading-tight mb-1 line-clamp-2">
            {article.title}
          </CardTitle>
          <p className="text-muted-foreground text-xs line-clamp-2 mb-2 flex-grow">
            {article.body}
          </p>
          <div className="text-xs text-muted-foreground mt-auto">
            <p>{format(new Date(article.publicationDate), 'MMM d, yyyy')}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
