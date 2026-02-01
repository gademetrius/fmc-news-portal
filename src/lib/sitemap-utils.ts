import { SitemapStream, streamToPromise } from 'sitemap';
import { Readable } from 'stream';
import fs from 'fs';
import path from 'path';

interface NewsArticle {
  slug: string;
  publicationDate: string;
  // Add other properties if needed
}

export async function generateSitemap(): Promise<Buffer> {
  const stream = new SitemapStream({ hostname: 'https://www.fmc-comunica.com.br' });

  const newsFilePath = path.join(process.cwd(), 'src', 'data', 'news.json');
  const newsData = fs.readFileSync(newsFilePath, 'utf8');
  const newsArticles: NewsArticle[] = JSON.parse(newsData);

  newsArticles.forEach(article => {
    stream.write({ url: `/news/view/${article.slug}`, lastmod: article.publicationDate, changefreq: 'daily', priority: 0.7 });
  });

  stream.end();

  return streamToPromise(stream);
}
