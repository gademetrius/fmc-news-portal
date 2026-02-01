
import axios from 'axios';
import * as cheerio from 'cheerio';
import { writeFileSync, readFileSync } from 'fs';
import { resolve } from 'path';

const SITE_URL = 'https://www.fmc-comunica.com.br';

async function scrapeUrl(url: string): Promise<any | null> {
    try {
        const { data } = await axios.get(url, { timeout: 15000 });
        const $ = cheerio.load(data);

        const titleSelectors = ['h1.h1-title-interna-news', 'h1.h1-title-interna-player', 'h1'];
        let title = '';
        for (const selector of titleSelectors) {
            title = $(selector).first().text().trim();
            if (title) break;
        }

        if (!title) {
            console.log(`   ⚠️ Skipping URL: ${url} - No title found.`);
            return null;
        }

        const urlPath = new URL(url).pathname;
        const safeTitle = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
        const slug = urlPath.split('/').pop() || safeTitle;

        let imageUrl = $('meta[property="og:image"]').attr('content');

        if (!imageUrl) {
            const imageSelectors = [
                'div.container-capa-news img',
                'div.text-news-interna img',
                'div.container-player-pod-int img',
            ];
            for (const selector of imageSelectors) {
                const src = $(selector).first().attr('src');
                if (src) {
                    imageUrl = src;
                    break;
                }
            }
        }

        if (imageUrl && !imageUrl.startsWith('http')) {
            imageUrl = `${SITE_URL}${imageUrl}`;
        }

        const bodySelectors = ['article[itemscope] > p:last-of-type'];
        let body = '';
        for (const selector of bodySelectors) {
            body = $(selector).html()?.trim() || '';
            if (body) break;
        }

        const dateSelectors = ['div.container-data-news > div > h6', 'div.container-data-news > h6'];
        let publicationDate = '';
        for (const selector of dateSelectors) {
            publicationDate = $(selector).first().text().trim();
            if (publicationDate) break;
        }

        console.log(`   ✅ Scraped: ${slug}`);

        return {
            slug,
            title,
            url,
            imageUrl: imageUrl || '',
            body,
            publicationDate,
            category: url.includes('/podcasts/') ? 'Podcast' : 'Geral',
        };
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            console.log(`   ⚠️ Skipping URL ${url}: Not found (404).`);
        } else {
            console.error(`   ❌ Failed to scrape URL ${url}: ${(error as Error).message}`);
        }
        return null;
    }
}

async function main() {
    console.log('🚀 Starting content scraping process from sitemap...');

    const sitemapPath = resolve(process.cwd(), 'sitemap.xml');
    let sitemapContent = '';
    try {
        sitemapContent = readFileSync(sitemapPath, 'utf-8');
    } catch (error) {
        console.error('❌ Failed to read sitemap.xml:', error);
        return;
    }

    const $ = cheerio.load(sitemapContent, { xmlMode: true });
    const urlsToScrape = $('loc').map((i, el) => $(el).text()).get()
        .filter(url => url.includes('/view/'));

    const uniqueUrls = [...new Set(urlsToScrape)];
    console.log(`Found ${uniqueUrls.length} unique content URLs in sitemap.`);

    const newContent: any[] = [];
    for (const url of uniqueUrls) {
        const content = await scrapeUrl(url);
        if (content) {
            newContent.push(content);
        }
    }

    const outputPath = resolve(process.cwd(), 'src/data/news.json');
    let existingContent: any[] = [];
    try {
        const fileContent = readFileSync(outputPath, 'utf-8');
        existingContent = JSON.parse(fileContent);
    } catch (error) {
        console.log('No existing news.json found or it is empty. Starting fresh.');
    }

    const allContentMap = new Map();
    existingContent.forEach(item => allContentMap.set(item.slug, item));
    newContent.forEach(item => allContentMap.set(item.slug, item));
    const combinedContent = Array.from(allContentMap.values());

    if (combinedContent.length > 0) {
        const sortedContent = combinedContent.sort((a, b) => {
            const idA = parseInt(a.slug.match(/^(\d+)-/)?.[1] || '0', 10);
            const idB = parseInt(b.slug.match(/^(\d+)-/)?.[1] || '0', 10);
            return idB - idA;
        });

        console.log(`\nWriting ${sortedContent.length} total items to ${outputPath}...`);
        writeFileSync(outputPath, JSON.stringify(sortedContent, null, 2));
        console.log('✅ Scraping batch completed successfully!');
    } else {
        console.log('\nNo new content was scraped in this batch.');
    }
}

main();
