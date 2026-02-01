import json
import re

# Read the JSON file
with open('src/data/news.json', 'r') as f:
    news_data = json.load(f)

# Define categories
categories = {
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
}

# Update categories and publication dates
for article in news_data:
    slug = article['slug']
    article_id = slug.split('-')[0]

    if article_id in categories:
        article['category'] = categories[article_id]

    # Extract date from imageUrl
    match = re.search(r'(\d{4}-\d{2}-\d{2})', article['imageUrl'])
    if match:
        article['publicationDate'] = match.group(1)

# Write the updated data to a new file
with open('src/data/news_adjusted.json', 'w') as f:
    json.dump(news_data, f, indent=2, ensure_ascii=False)

print('File news_adjusted.json created successfully.')