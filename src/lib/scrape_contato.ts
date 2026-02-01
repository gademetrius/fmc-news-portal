
import axios from 'axios';
import * as cheerio from 'cheerio';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

const url = 'https://www.fmc.com.br/contato';
const outputFile = resolve(process.cwd(), 'src/data/contato.json');

async function scrapeContato() {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);

        const contato = {
            email: $('.elementor-widget-container a[href^="mailto:"]').text().trim(),
            telefone: $('.elementor-widget-container a[href^="tel:"]').text().trim(),
            redesSociais: $('.elementor-social-icons-wrapper a').map((i, el) => ({
                url: $(el).attr('href'),
                icon: $(el).find('i').attr('class'),
            })).get(),
        };

        writeFileSync(outputFile, JSON.stringify(contato, null, 2));
        console.log(`   ✅ Scraped and saved contato data to ${outputFile}`);
    } catch (error) {
        console.error(`   ❌ Failed to scrape contato page: ${(error as Error).message}`);
    }
}

scrapeContato();
