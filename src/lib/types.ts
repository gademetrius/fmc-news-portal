export type NewsCategory = 'Politics' | 'Local' | 'Culture' | 'Events' | 'Radio';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  body: string;
  publicationDate: string; // ISO 8601 format
  category: NewsCategory;
  imageId: string;
}
