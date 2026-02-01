"use client";

import { useState, useEffect, useCallback } from 'react';
import { Speaker, Play, Pause, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";

interface TextToSpeechProps {
  textToSpeak: string;
}

export function TextToSpeech({ textToSpeak }: TextToSpeechProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // This effect runs only on the client
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
    }
    
    // Cleanup function to cancel speech synthesis on component unmount
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = useCallback(() => {
    if (!isSupported) {
      toast({
        title: "Unsupported Feature",
        description: "Text-to-speech is not supported by your browser.",
        variant: "destructive",
      });
      return;
    }

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = (event) => {
        toast({
          title: "Speech Error",
          description: `An error occurred during speech synthesis: ${event.error}`,
          variant: "destructive",
        });
        setIsSpeaking(false);
        setIsPaused(false);
    };

    window.speechSynthesis.cancel(); // Cancel any previous speech
    window.speechSynthesis.speak(utterance);
  }, [isSupported, isPaused, textToSpeak, toast]);

  const handlePause = () => {
    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsSpeaking(false);
    }
  };

  const handleStop = () => {
    if(isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  };
  
  if (!isSupported) {
    return (
        <Button variant="outline" size="sm" onClick={handleSpeak}>
            <Speaker className="mr-2 h-4 w-4" />
            Listen
        </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {!isSpeaking && !isPaused ? (
        <Button variant="outline" size="sm" onClick={handleSpeak}>
          <Speaker className="mr-2 h-4 w-4" />
          Listen to article
        </Button>
      ) : (
        <>
          <Button variant="outline" size="icon" onClick={isPaused ? handleSpeak : handlePause} aria-label={isPaused ? "Resume" : "Pause"}>
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
          <Button variant="outline" size="icon" onClick={handleStop} aria-label="Stop">
            <Square className="h-4 w-4" />
          </Button>
        </>
      )}
    </div>
  );
}
