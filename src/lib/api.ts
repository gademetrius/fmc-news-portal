import type { NewsArticle } from './types';
import path from 'path';
import fs from 'fs';

// Construct the path to the data file
const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'news_adjusted.json');

/**
 * Reads the local news.json file and returns all articles.
 * This is now the primary way to get articles, ensuring a fast user experience.
 */
function getLocalArticles(): NewsArticle[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(fileContent) as NewsArticle[];
    }
  } catch (error) {
    console.error('Error reading or parsing local news data:', error);
  }
  // Return an empty array if the file doesn't exist or if there's an error
  return [];
}

/**
 * Fetches all articles from the local data file.
 */
export async function getArticles(): Promise<NewsArticle[]> {
  return getLocalArticles();
}

/**
 * Fetches a single article by its slug from the local data file.
 */
export async function getArticle(slug: string): Promise<NewsArticle | undefined> {
  const articles = getLocalArticles();
  const article = articles.find((a) => a.slug === slug);

  if (article) {
    // Remove the first h1 and the first img tag from the body
    article.body = article.body.replace(/<h1[^>]*>.*?<\/h1>/, '');
    article.body = article.body.replace(/<img[^>]*>/, '');
  }

  return article;
}

/**
 * Provides all articles for generating static paths at build time.
 */
export async function getAllArticlesForStaticParams(): Promise<NewsArticle[]> {
  return getLocalArticles();
}
