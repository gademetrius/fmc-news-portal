
import { writeFileSync, readFileSync } from 'fs';
import { resolve } from 'path';

interface Article {
    slug: string;
    title: string;
    url: string;
    imageUrl: string;
    body: string;
    publicationDate: string;
    category: string;
}

// Mapeamento de palavras-chave para categorias
const categoryKeywords: { [key: string]: string[] } = {
    'Cultura': ['cultura', 'música', 'cinema', 'graffiti', 'samba', 'hip-hop', 'agenda cultural'],
    'Política': ['política', 'prefeitura', 'câmara', 'vereador', 'lei', 'eleição', 'governo', 'bolsonaro', 'lula', 'toffoli'],
    'Bauru': ['bauru', 'emdurb', 'sinserm', 'prefeitura de bauru'],
    'Saúde': ['saúde', 'hospital', 'ubs', 'medicina', 'pandemia'],
    'Artigos': ['artigo', 'opinião', 'resumo', 'análise'],
    'IFMC': ['ifmc', 'instituto formando mentes coletivas'],
    'Região 014': ['região', 'acidente', 'polícia'],
    'Colunas': ['coluna', 'crônica', 'ponto de vista'],
};

function getCategory(title: string, body: string): string {
    const content = `${title.toLowerCase()} ${body.toLowerCase()}`;
    for (const category in categoryKeywords) {
        for (const keyword of categoryKeywords[category]) {
            if (content.includes(keyword)) {
                return category;
            }
        }
    }
    return 'Geral';
}

function convertRelativeDate(relativeDate: string): string {
    const now = new Date();
    const parts = relativeDate.toLowerCase().split(' ');

    if (parts.includes('dias')) {
        const days = parseInt(parts[0], 10);
        now.setDate(now.getDate() - days);
    } else if (parts.includes('semana')) {
        const weeks = parseInt(parts[0], 10) || 1; // Handle "1 semana" and "semana"
        now.setDate(now.getDate() - weeks * 7);
    } else if (parts.includes('mês') || parts.includes('meses')) {
        const months = parseInt(parts[0], 10) || 1;
        now.setMonth(now.getMonth() - months);
    } else if (parts.includes('horas')) {
        const hours = parseInt(parts[0], 10);
        now.setHours(now.getHours() - hours);
    } else {
        // Try to parse a fixed date format DD/MM/YYYY, if available
        const dateMatch = relativeDate.match(/(\d{2}\/\d{2}\/\d{4})/);
        if (dateMatch) {
            const [day, month, year] = dateMatch[0].split('/');
            return `${year}-${month}-${day}`;
        }
        // Default to today if format is unknown
    }

    return now.toISOString().split('T')[0];
}


function adjustNewsData() {
    const newsPath = resolve(process.cwd(), 'src/data/news.json');
    const adjustedPath = resolve(process.cwd(), 'src/data/news_adjusted.json');

    try {
        console.log('🔄 Adjusting news data...');
        const newsData = JSON.parse(readFileSync(newsPath, 'utf-8')) as Article[];

        const adjustedNews = newsData.map(article => ({
            ...article,
            publicationDate: convertRelativeDate(article.publicationDate),
            category: getCategory(article.title, article.body),
        }));

        writeFileSync(adjustedPath, JSON.stringify(adjustedNews, null, 2));
        console.log(`✅ Successfully adjusted and saved ${adjustedNews.length} articles to ${adjustedPath}`);

    } catch (error) {
        console.error('❌ Error adjusting news data:', error);
    }
}

adjustNewsData();
