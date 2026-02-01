
import requests, json, re
from bs4 import BeautifulSoup

def scrape_fmc():
    url = "https://www.fmc-comunica.com.br/"
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        response.encoding = 'utf-8'
        html_content = response.text
    except requests.exceptions.RequestException as e:
        print(f"Error fetching URL: {e}")
        return

    soup = BeautifulSoup(html_content, 'html.parser')

    # --- Extract News ---
    news_articles_raw = soup.select('article.card.article-card')
    news_data = []
    placeholder_images = []
    
    for i, article in enumerate(news_articles_raw, 1):
        title_element = article.select_one('h3.card-title')
        link_element = article.select_one('a.link-article')
        image_element = article.select_one('img')
        body_element = article.select_one('p.card-text')

        if title_element and link_element and image_element:
            title = title_element.get_text(strip=True)
            href = link_element.get('href', '')
            if href.startswith('/'):
                href = "https://www.fmc-comunica.com.br" + href
            
            img_src = image_element.get('src', '')
            if img_src.startswith('/'):
                img_src = "https://www.fmc-comunica.com.br" + img_src

            body = body_element.get_text(strip=True) if body_element else ""
            
            slug = re.sub(r'[^\w\s-]', '', title.lower())
            slug = re.sub(r'[-\s]+', '-', slug).strip('-')

            publication_date = f"2024-07-{30-i}T10:00:00Z" # Placeholder date
            
            category = 'Notícias'
            
            image_id = f'news-{i}'

            news_data.append({
                'id': str(i),
                'slug': slug,
                'title': title,
                'body': body,
                'publicationDate': publication_date,
                'category': category,
                'imageId': image_id
            })

            placeholder_images.append({
                'id': image_id,
                'description': title,
                'imageUrl': img_src,
                'imageHint': 'noticias fmc comunica'
            })

    # --- Format files ---
    
    # news-data.ts
    news_data_ts_content = f"import type {{ NewsArticle }} from './types';\n\nexport const newsArticles: NewsArticle[] = {json.dumps(news_data, indent=2, ensure_ascii=False)};"
    
    # placeholder-images.json
    placeholder_images_json_content = json.dumps({"placeholderImages": placeholder_images}, indent=2, ensure_ascii=False)

    # --- Extract Radio Stream ---
    radio_button = soup.select_one('.player-controls button.b-play')
    radio_stream_url = radio_button.get('data-stream') if radio_button else ''
    
    # --- Print results to be captured ---
    print("---fmc-news-data.ts---")
    print(news_data_ts_content)
    print("---fmc-end---")
    
    print("---fmc-placeholder-images.json---")
    print(placeholder_images_json_content)
    print("---fmc-end---")

    print("---fmc-radio-stream.txt---")
    print(radio_stream_url)
    print("---fmc-end---")

if __name__ == "__main__":
    scrape_fmc()
