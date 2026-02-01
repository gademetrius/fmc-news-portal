'use client';

import { useState, useEffect } from 'react';
import { useRadio } from '@/context/RadioContext';

// --- Interfaces and Icons ---
interface Song {
  title: string;
  artist: string;
  cover: string;
}

const PauseIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
);

const AlbumArtPlaceholder = () => (
    <div className="w-16 h-16 bg-zinc-800 rounded-md flex items-center justify-center flex-shrink-0">
        <svg className="w-8 h-8 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.1.895 2 2 2h2c1.105 0 2-.895 2-2M9 19H7c-1.105 0-2-.895-2-2V7c0-1.1.895-2 2-2h2c1.105 0 2 .895 2 2" />
        </svg>
    </div>
);

const LoadingSkeleton = () => (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-zinc-900 shadow-lg rounded-lg p-2 text-white max-w-xs w-full animate-pulse">
        <div className="w-16 h-16 bg-zinc-800 rounded-md"></div>
        <div className="flex-1 space-y-2 py-2">
            <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
            <div className="h-3 bg-zinc-800 rounded w-1/2"></div>
        </div>
    </div>
);

// --- The Visual Radio Player Component ---
export function RadioPlayer() {
    const { isPlaying, togglePlayPause } = useRadio();
    const [currentSong, setCurrentSong] = useState<Song | null>(null);
    const [coverArtError, setCoverArtError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const internalApiUrl = "/api/radio";

    const fetchSongInfo = async () => {
        if (!isPlaying) return;
        setIsLoading(true);
        try {
            const response = await fetch(internalApiUrl, { cache: 'no-store' });
            if (!response.ok) throw new Error('Internal API response not OK');

            const xmlText = await response.text();
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, "application/xml");

            const parsingError = xmlDoc.getElementsByTagName('parsererror');
            if (parsingError.length > 0) {
                console.error("XML parsing error:", parsingError[0].textContent);
            }

            const rawTitle = xmlDoc.getElementsByTagName('musica_atual')[0]?.textContent || 'Rádio no Ar - FMC News';
            const cover = xmlDoc.getElementsByTagName('capa_musica')[0]?.textContent || '';

            const separatorIndex = rawTitle.indexOf(' - ');
            const artist = separatorIndex > -1 ? rawTitle.substring(0, separatorIndex).trim() : 'Rádio no Ar';
            const title = separatorIndex > -1 ? rawTitle.substring(separatorIndex + 3).trim() : rawTitle;
            
            setCurrentSong({ artist, title, cover });

        } catch (error) {
            console.error("RadioPlayer: Failed to fetch or parse song info.", error);
            setCurrentSong({ artist: "Rádio no Ar", title: "FMC News", cover: '' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isPlaying) {
            const initialFetch = setTimeout(fetchSongInfo, 500);
            const interval = setInterval(fetchSongInfo, 10000);
            return () => {
                clearTimeout(initialFetch);
                clearInterval(interval);
            };
        }
    }, [isPlaying]);

    useEffect(() => {
        setCoverArtError(false);
    }, [currentSong?.cover]);

    if (!isPlaying) return null;
    if (isLoading || !currentSong) return <LoadingSkeleton />;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-zinc-900 shadow-lg rounded-lg p-2 text-white max-w-xs w-full">
            {currentSong.cover && !coverArtError ? (
                <img
                    src={currentSong.cover}
                    alt={`Capa de ${currentSong.title}`}
                    width={64}
                    height={64}
                    className="rounded-md aspect-square object-cover flex-shrink-0"
                    onError={() => setCoverArtError(true)}
                />
            ) : (
                <AlbumArtPlaceholder />
            )}
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold truncate" title={currentSong.title}>{currentSong.title}</p>
                <p className="text-xs text-zinc-400 truncate" title={currentSong.artist}>{currentSong.artist}</p>
            </div>
            <button onClick={togglePlayPause} className="flex-shrink-0 text-white hover:text-accent transition-colors p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-accent/50">
                <PauseIcon />
            </button>
        </div>
    );
}
