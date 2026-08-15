import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element lazily
    audioRef.current = new Audio('/audio/theme.mp3');
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Catch potential errors if file doesn't exist
      audioRef.current.play().catch(e => console.warn('Audio playback failed (file might be missing)', e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-lg text-white"
      whileHover={{ scale: 1.1, rotate: 10 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleAudio}
      title={isPlaying ? "Mute music" : "Play music"}
    >
      {isPlaying ? <Music size={20} /> : <VolumeX size={20} />}
    </motion.button>
  );
}
