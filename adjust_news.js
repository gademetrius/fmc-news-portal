
const fs = require('fs');

fs.readFile('src/data/news.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading news.json:', err);
        return;
    }

    let newsData = JSON.parse(data);

    const categories = {
        '336': 'Bauru',
        '281': 'Bauru',
        '335': 'Artigos',
        '334': 'Política',
        '333': 'Cultura',
        '332': 'Colunas',
        '331': 'Bauru',
        '330': 'Bauru',
        '329': 'Bauru',
        '328': 'Política',
        '327': 'Bauru',
        '326': 'Saúde',
        '325': 'Bauru',
        '324': 'Bauru',
        '323': 'Política',
        '322': 'Bauru',
        '321': 'Bauru',
        '320': 'IFMC',
        '319': 'Bauru',
        '318': 'Bauru',
        '317': 'Região 014',
        '316': 'Cultura',
        '315': 'IFMC',
        '314': 'Artigos',
        '313': 'Colunas'
    };

    newsData.forEach(article => {
        const slug = article.slug;
        const articleId = slug.split('-')[0];

        if (categories[articleId]) {
            article.category = categories[articleId];
        }

        const match = article.imageUrl.match(/(\d{4}-\d{2}-\d{2})/);
        if (match) {
            article.publicationDate = match[1];
        }
    });

    fs.writeFile('src/data/news_adjusted.json', JSON.stringify(newsData, null, 2), 'utf8', (err) => {
        if (err) {
            console.error('Error writing news_adjusted.json:', err);
            return;
        }
        console.log('File news_adjusted.json created successfully with adjusted categories and dates.');
    });
});
