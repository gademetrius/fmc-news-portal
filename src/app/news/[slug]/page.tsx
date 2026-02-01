import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getAllArticlesForStaticParams, getArticle } from '@/lib/api';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { TextToSpeech } from '@/components/text-to-speech';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const articles = await getAllArticlesForStaticParams();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params.slug);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === article.imageId);

  return (
    <article className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="space-y-4 mb-8">
        <Badge variant="secondary" className="bg-accent text-accent-foreground font-semibold">
          {article.category}
        </Badge>
        <h1 className="text-3xl md:text-5xl font-headline font-black tracking-tight text-primary">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-4 text-muted-foreground">
          <p className="text-sm">
            Published on {format(new Date(article.publicationDate), 'MMMM d, yyyy')}
          </p>
          <TextToSpeech textToSpeak={`${article.title}. ${article.body}`} />
        </div>
      </header>

      {image && (
        <div className="relative aspect-video w-full overflow-hidden mb-8 border-2 border-primary">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={image.imageHint}
          />
        </div>
      )}

      <div className="text-lg leading-relaxed space-y-6 text-foreground/90">
        {article.body.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
