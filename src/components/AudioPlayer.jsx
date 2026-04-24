import { useState, useEffect, useRef } from 'react';

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (audio) {
            audio.volume = 0.3; // Soft volume (30%)
        }

        const handleInteraction = () => {
            if (!isPlaying && audio) {
                audio.play()
                    .then(() => setIsPlaying(true))
                    .catch(() => { }); // Suppress interaction error
            }
        };

        // Attempt autoplay on mount
        if (audio && !isPlaying) {
            audio.play()
                .then(() => setIsPlaying(true))
                .catch(() => {
                    // Autoplay blocked without interaction — wait for click/scroll
                    document.addEventListener('click', handleInteraction, { once: true });
                    document.addEventListener('scroll', handleInteraction, { once: true });
                    document.addEventListener('touchstart', handleInteraction, { once: true });
                });
        }

        return () => {
            document.removeEventListener('click', handleInteraction);
            document.removeEventListener('scroll', handleInteraction);
            document.removeEventListener('touchstart', handleInteraction);
        };
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <>
            <audio ref={audioRef} src="/audio.mp3" loop />
            <button className="audio-toggle" onClick={togglePlay} aria-label={isPlaying ? "Pause Music" : "Play Music"}>
                {isPlaying ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                )}
            </button>
        </>
    );
}
