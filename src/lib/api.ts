'use server';

import { newsArticles } from './news-data';
import type { NewsArticle } from './types';

/**
 * Fetches all news articles, sorted by publication date.
 * In a real application, this would fetch from your CMS.
 */
export async function getArticles(): Promise<NewsArticle[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  // In a real app, you'd fetch from an endpoint like:
  // const res = await fetch('https://fmc-comunica.com/api/news');
  // const data = await res.json();
  // return data.articles;

  return newsArticles.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
}

/**
 * Fetches a single article by its slug.
 */
export async function getArticle(slug: string): Promise<NewsArticle | undefined> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));
  return newsArticles.find((a) => a.slug === slug);
}

/**
 * Fetches all articles for generating static paths.
 * No sorting needed here.
 */
export async function getAllArticlesForStaticParams(): Promise<NewsArticle[]> {
    return Promise.resolve(newsArticles);
}


/**
 * Fetches the specific article for the radio.
 */
export async function getRadioArticle(): Promise<NewsArticle | undefined> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 500));
  return newsArticles.find(a => a.category === 'Radio');
}
