
import axios from 'axios';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, extname } from 'path';

const newsDataPath = resolve(process.cwd(), 'src/data/news.json');
const coversDir = resolve(process.cwd(), 'public/news-covers');

// Function to download and save an image
async function downloadImage(url: string, filepath: string) {
    try {
        const response = await axios({ url, responseType: 'arraybuffer' });
        writeFileSync(filepath, response.data);
        console.log(`   ✅ Downloaded: ${filepath}`);
        return true;
    } catch (error) {
        console.error(`   ❌ Failed to download ${url}: ${(error as Error).message}`);
        return false;
    }
}

async function main() {
    console.log('🚀 Starting image download process...');

    // Create the covers directory if it doesn't exist
    if (!existsSync(coversDir)) {
        mkdirSync(coversDir, { recursive: true });
    }

    // Read the news data
    let newsData;
    try {
        newsData = JSON.parse(readFileSync(newsDataPath, 'utf-8'));
    } catch (error) {
        console.error('❌ Failed to read news.json:', error);
        return;
    }

    // Download images
    for (const article of newsData) {
        if (article.imageUrl) {
            const extension = extname(article.imageUrl).split('?')[0] || '.jpg';
            const filename = `${article.slug}${extension}`;
            const filepath = resolve(coversDir, filename);

            // Check if the image already exists before downloading
            if (!existsSync(filepath)) {
                await downloadImage(article.imageUrl, filepath);
            } else {
                console.log(`   ☑️ Skipping already downloaded image: ${filename}`);
            }
        }
    }

    console.log('\n✅ Image download process completed!');
}

main();
