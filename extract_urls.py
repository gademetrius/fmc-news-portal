import re

with open('sitemap.xml', 'r') as f:
    sitemap = f.read()

news_urls = re.findall(r'<loc>(https://www.fmc-comunica.com.br/news/view/.*?)</loc>', sitemap)

for url in news_urls:
    print(url)
