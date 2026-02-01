'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Radio, X, ChevronUp, ChevronDown } from 'lucide-react';
import { TextToSpeech } from './text-to-speech';
import type { NewsArticle } from '@/lib/types';
import { getRadioArticle } from '@/lib/api';
import { Skeleton } from './ui/skeleton';

export function RadioPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [radioArticle, setRadioArticle] = useState<NewsArticle | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      setIsLoading(true);
      const article = await getRadioArticle();
      setRadioArticle(article);
      setIsLoading(false);
    };

    fetchArticle();
  }, []);

  if (!isOpen) {
      return (
          <div className="fixed bottom-4 right-4 z-50">
              <Button onClick={() => setIsOpen(true)} size="icon" className="h-14 w-14">
                  <Radio className="h-6 w-6" />
              </Button>
          </div>
      )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 border-2 border-primary">
        <CardHeader className="flex flex-row items-center justify-between p-3 space-y-0">
          <div className="flex items-center gap-2">
            <Radio className="h-5 w-5 text-accent-foreground" />
            <CardTitle className="text-base font-headline">FMC Radio</CardTitle>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsMinimized(!isMinimized)}>
              {isMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        {!isMinimized && (
          <CardContent className="p-3 pt-0">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="pt-2">
                  <Skeleton className="h-9 w-[120px]" />
                </div>
              </div>
            ) : radioArticle ? (
              <>
                <p className="text-sm font-semibold mb-2 line-clamp-2">{radioArticle.title}</p>
                <TextToSpeech textToSpeak={`${radioArticle.title}. ${radioArticle.body}`} />
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Conteúdo da rádio não disponível.</p>
            )}
          </CardContent>
        )}
      </Card>
    </div>
  );
}
