
import { promises as fs } from 'fs';
import path from 'path';

interface Article {
    slug: string;
    title: string;
    imageUrl: string;
    body: string;
    publicationDate: string;
    category: string;
}

async function getArticle(slug: string): Promise<Article | undefined> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'news_adjusted.json');
    const fileContent = await fs.readFile(filePath, 'utf8');
    const articles: Article[] = JSON.parse(fileContent);
    return articles.find(article => article.slug === slug);
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const article = await getArticle(slug);

    if (!article) {
        return <div>Artigo não encontrado.</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
                <p className="text-gray-600 text-sm mb-4">{article.publicationDate} | {article.category}</p>
                <img src={article.imageUrl} alt={article.title} className="w-full h-auto object-cover rounded-lg mb-8" />
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: article.body }} />
            </div>
        </div>
    );
}
