import { SitemapStream, streamToPromise } from 'sitemap';
import { Readable } from 'stream';
import { generateSitemap } from '@/lib/sitemap-utils';
import { NextApiRequest, NextApiResponse } from 'next';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const sitemap = await generateSitemap();
    res.setHeader('Content-Type', 'application/xml');
    res.write(sitemap);
    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).end();
  }
};
