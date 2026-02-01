
import axios from 'axios';
import * as cheerio from 'cheerio';
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const NEWS_FILE_PATH = resolve(process.cwd(), 'src', 'data', 'news.json');

async function fetchArticleData(url: string): Promise<{ body: string, publicationDate: string }> {
    try {
        const { data } = await axios.get(url, { timeout: 15000 });
        const $ = cheerio.load(data);

        const bodySelectors = [
            'div.text-news-interna',
            'div.container-player-pod-int',
            'article[itemscope]',
            '.news-content',
            '.article-body',
            '#article-body',
        ];

        let body = '';
        for (const selector of bodySelectors) {
            const content = $(selector).html()?.trim();
            if (content) {
                body = content;
                break;
            }
        }

        const dateSelectors = [
            '.date-news-interna',
            '.published-date',
            '.post-date',
            'time'
        ];

        let publicationDate = '';
        for (const selector of dateSelectors) {
            const date = $(selector).text()?.trim();
            if (date) {
                publicationDate = date;
                break;
            }
        }

        return { body, publicationDate };
    } catch (error) {
        console.error(`Failed to fetch article data from ${url}:`, error);
        return { body: '', publicationDate: '' };
    }
}

async function updateNewsFile() {
    let articles = [];
    try {
        articles = JSON.parse(readFileSync(NEWS_FILE_PATH, 'utf-8'));
    } catch (error) {
        console.error('Failed to read news.json:', error);
        return;
    }

    for (const article of articles) {
        if (!article.body || !article.publicationDate) {
            console.log(`Fetching data for: ${article.title}`);
            const { body, publicationDate } = await fetchArticleData(article.url);
            if (body && !article.body) {
                article.body = body;
            }
            if (publicationDate && !article.publicationDate) {
                article.publicationDate = publicationDate;
            }
        }
    }

    writeFileSync(NEWS_FILE_PATH, JSON.stringify(articles, null, 2));
    console.log('Successfully updated news.json with article data.');
}

updateNewsFile();
