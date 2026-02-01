
import os

categories = {}
for filename in os.listdir('public/news-covers'):
    if filename.endswith(('.jpg', '.jpeg', '.png')):
        article_id = filename.split('-')[0]
        categories[article_id] = 'General'

with open('categories.txt', 'w') as f:
    f.write(str(categories))
