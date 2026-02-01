import type { NextApiRequest, NextApiResponse } from 'next';

// Define the expected structure of a news article
interface NewsArticle {
  title: string;
  url: string;
  imageUrl: string;
  description: string;
  publicationDate: string;
}

// A basic error structure
interface ErrorResponse {
  error: string;
  details?: string;
}

// A simple in-memory cache to avoid excessive fetching during development
const cache = {
  data: null as NewsArticle[] | null,
  timestamp: 0,
};

const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<NewsArticle[] | ErrorResponse>
) {
  const now = Date.now();

  // Return cached data if it's still fresh
  if (cache.data && (now - cache.timestamp < CACHE_DURATION)) {
    return res.status(200).json(cache.data);
  }

  try {
    // Fetch the HTML content from the target URL
    const response = await fetch('https://www.fmc-comunica.com.br/news?p=1&q=');
    if (!response.ok) {
      throw new Error(`Failed to fetch news. Status: ${response.status}`);
    }
    const html = await response.text();

    // Use a robust method to parse the HTML and extract news articles
    // Note: This is a simplified example. A real-world scraper would use a library
    // like Cheerio or JSDOM for more reliable parsing.
    const articles: NewsArticle[] = [];
    const articleRegex = /<article class="card article-card">[\s\S]*?<\/article>/g;
    const titleRegex = /<h3 class="card-title">([\s\S]*?)<\/h3>/;
    const urlRegex = /href="([\s\S]*?)"/;
    const imageRegex = /src="([\s\S]*?)"/;
    const descriptionRegex = /<p class="card-text">([\s\S]*?)<\/p>/;
    const dateRegex = /<small class="text-muted">([\s\S]*?)<\/small>/;

    let match;
    while ((match = articleRegex.exec(html)) !== null) {
      const articleHtml = match[0];

      const titleMatch = articleHtml.match(titleRegex);
      const urlMatch = articleHtml.match(urlRegex);
      const imageMatch = articleHtml.match(imageRegex);
      const descriptionMatch = articleHtml.match(descriptionRegex);
      const dateMatch = articleHtml.match(dateRegex);

      if (titleMatch && urlMatch && imageMatch && descriptionMatch && dateMatch) {
        articles.push({
          title: titleMatch[1].trim(),
          url: `https://www.fmc-comunica.com.br${urlMatch[1]}`, // Make URL absolute
          imageUrl: `https://www.fmc-comunica.com.br${imageMatch[1]}`, // Make URL absolute
          description: descriptionMatch[1].trim(),
          publicationDate: dateMatch[1].trim(),
        });
      }
    }
    
    if (articles.length === 0) {
        // This can happen if the website structure changes.
        throw new Error('Could not parse any articles. The website layout may have changed.');
    }

    // Update the cache
    cache.data = articles;
    cache.timestamp = now;

    // Send the extracted articles as a JSON response
    res.status(200).json(articles);

  } catch (error) {
    console.error('Error scraping news:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    res.status(500).json({ error: 'Failed to scrape news', details: errorMessage });
  }
}
