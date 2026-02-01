
import axios from 'axios';
import * as cheerio from 'cheerio';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

const url = 'https://www.fmc-comunica.com.br/team';
const outputFile = resolve(process.cwd(), 'src/data/equipe.json');

async function scrapeEquipe() {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);

        const equipe = $('.card-equipe').map((i, el) => {
            const name = $(el).find('.card-title').text().trim();
            const role = $(el).find('.card-text').text().trim();
            let imageUrl = $(el).find('img').attr('src');
            // Make sure the image URL is absolute
            if (imageUrl && !imageUrl.startsWith('http')) {
                imageUrl = `https://www.fmc-comunica.com.br${imageUrl}`;
            }
            return { name, role, imageUrl };
        }).get();

        writeFileSync(outputFile, JSON.stringify(equipe, null, 2));
        console.log(`   ✅ Scraped and saved equipe data to ${outputFile}`);
    } catch (error) {
        console.error(`   ❌ Failed to scrape equipe page: ${(error as Error).message}`);
    }
}

scrapeEquipe();
