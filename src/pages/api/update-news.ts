import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const NEWS_FILE_PATH = resolve(process.cwd(), 'src', 'data', 'news.json');

async function fetchArticleBody(url: string): Promise<string> {
    try {
        const { data } = await axios.get(url, { timeout: 15000 });
        const $ = cheerio.load(data);
        const bodySelectors = [
            'div.text-news-interna',
            'div.container-player-pod-int',
            'article[itemscope]'
        ];
        let body = '';
        for (const selector of bodySelectors) {
            const content = $(selector).html()?.trim();
            if (content) {
                body = content;
                break;
            }
        }
        return body;
    } catch (error) {
        console.error(`Failed to fetch article body from ${url}:`, error);
        return '';
    }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    let articles = [];
    try {
        articles = JSON.parse(readFileSync(NEWS_FILE_PATH, 'utf-8'));
    } catch (error) {
        return res.status(500).json({ message: 'Failed to read news.json', error });
    }

    for (const article of articles) {
        if (!article.body || article.body.trim() === '') {
            console.log(`Fetching body for: ${article.title}`);
            article.body = await fetchArticleBody(article.url);
        }
    }

    try {
        writeFileSync(NEWS_FILE_PATH, JSON.stringify(articles, null, 2));
        res.status(200).json({ message: 'Successfully updated news.json with article bodies.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to write updated news.json', error });
    }
}
