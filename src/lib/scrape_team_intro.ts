
import axios from 'axios';
import * as cheerio from 'cheerio';

async function scrapeTeamIntro() {
    try {
        const { data } = await axios.get('https://www.fmc-comunica.com.br/team');
        const $ = cheerio.load(data);
        const introParagraph = $('.container > .row > .col-12 > p').text().trim();
        console.log(introParagraph);
    } catch (error) {
        console.error(`   ❌ Failed to scrape team page intro: ${(error as Error).message}`);
    }
}

scrapeTeamIntro();
