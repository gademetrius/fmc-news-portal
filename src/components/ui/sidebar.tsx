import React from 'react';
import Link from 'next/link';
import newsData from '@/data/news_adjusted.json';

const Sidebar = () => {
  // Extract unique categories and sort them
  const categories = [...new Set(newsData.map(news => news.category))].sort();

  return (
    <aside className="w-full md:w-1/3 lg:w-1/4 p-4">
      {/* YouTube Video Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Acompanhe em vídeo!</h2>
        <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden">
          <iframe 
            src="https://www.youtube.com/embed/0Ydd-JJvhAg" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>

      {/* Categories Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Categorias</h2>
        <ul>
          {categories.map(category => (
            <li key={category} className="mb-2">
              <Link href={`/category/${encodeURIComponent(category.toLowerCase())}`} className="text-lg text-gray-700 hover:text-accent-foreground transition-colors duration-200">
                  {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
