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
        <div className="flex flex-col flex-grow p-4">
          <Badge variant="secondary" className="mb-2 self-start bg-accent/20 text-accent-foreground">{article.category}</Badge>
          <CardTitle className="font-headline text-lg leading-tight mb-2 line-clamp-2">
            {article.title}
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">
            {article.body}
          </p>
          <div className="text-sm text-muted-foreground mt-auto">
            <p>{format(new Date(article.publicationDate), 'MMMM d, yyyy')}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
