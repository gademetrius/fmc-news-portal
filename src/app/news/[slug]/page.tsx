import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getAllArticlesForStaticParams, getArticle } from '@/lib/api';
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

  return (
    <article className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="space-y-4 mb-8">
        <h1 className="text-3xl md:text-5xl font-headline font-black tracking-tight text-primary">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-4 text-muted-foreground">
          <p className="text-sm">
            Publicado: {article.publicationDate}
          </p>
          <TextToSpeech textToSpeak={`${article.title}. ${article.body}`} />
        </div>
      </header>

      {
        <div className="relative aspect-video w-full overflow-hidden mb-8 border-2 border-primary">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      }

      <div
        className="text-lg leading-relaxed space-y-6 text-foreground/90"
        dangerouslySetInnerHTML={{ __html: article.body }}
      />
    </article>
  );
}
