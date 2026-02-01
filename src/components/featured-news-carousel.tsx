"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card } from '@/components/ui/card';
import type { NewsArticle } from '@/lib/types';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import Autoplay from "embla-carousel-autoplay";

interface FeaturedNewsCarouselProps {
  articles: NewsArticle[];
}

export function FeaturedNewsCarousel({ articles }: FeaturedNewsCarouselProps) {
    const getImage = (imageId: string): ImagePlaceholder | undefined => {
        return PlaceHolderImages.find(img => img.id === imageId);
    }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        <h2 className="text-3xl font-headline font-bold mb-6">Featured News</h2>
        <Carousel
            opts={{
                align: "start",
                loop: true,
            }}
            plugins={[
                Autoplay({
                  delay: 5000,
                  stopOnInteraction: true,
                }),
            ]}
            className="w-full"
        >
        <CarouselContent>
          {articles.map((article) => {
            const image = getImage(article.imageId);
            if (!image) return null;
            return (
              <CarouselItem key={article.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Link href={`/news/${article.slug}`} className="group block h-full">
                    <Card className="h-full overflow-hidden border-2 border-primary">
                        <div className="relative aspect-video w-full">
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={image.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
                            <div className="absolute bottom-0 left-0 p-4">
                                <h3 className="font-headline text-xl font-bold text-white line-clamp-2">
                                    {article.title}
                                </h3>
                            </div>
                        </div>
                    </Card>
                  </Link>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}
