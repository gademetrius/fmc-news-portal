
import { promises as fs } from 'fs';
import path from 'path';
import Link from 'next/link';

interface Article {
    slug: string;
    title: string;
    imageUrl: string;
    category: string;
    publicationDate: string;
}

// This function converts a category name into a URL-safe slug
const slugifyCategory = (category: string) => {
    return category.toLowerCase().replace(/ /g, '-').replace(/ã/g, 'a');
};

async function getArticlesByCategory(category: string): Promise<Article[]> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'news_adjusted.json');
    const fileContent = await fs.readFile(filePath, 'utf8');
    const articles: Article[] = JSON.parse(fileContent);
    
    // The `category` from params is already a slug (e.g., 'sao-paulo')
    const decodedCategory = decodeURIComponent(category);

    return articles.filter(article => {
        // We slugify the category from the article to compare with the URL slug
        return slugifyCategory(article.category) === decodedCategory;
    });
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
    const { category } = params; // e.g., 'sao-paulo'
    const articles = await getArticlesByCategory(category);

    // Create a display-friendly category name (e.g., "Sao Paulo")
    const displayCategory = decodeURIComponent(category).replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Notícias sobre {displayCategory}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map(article => (
                    // Here, we also need to slugify the category for the link
                    <Link key={article.slug} href={`/noticias/${slugifyCategory(article.category)}/${article.slug}`} className="block border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h2 className="text-xl font-semibold mb-2">{article.title}</h2>
                            <p className="text-gray-600 text-sm">{article.publicationDate}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
