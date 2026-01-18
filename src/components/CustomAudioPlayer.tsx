import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import playIcon from '../public/icons/play.svg';
import pauseIcon from '../public/icons/pause.svg';
import volumeIcon from '../public/icons/volume.svg';

interface CustomAudioPlayerProps {
  src: string;
  className?: string;
}

const CustomAudioPlayer: React.FC<CustomAudioPlayerProps> = ({ src, className = '' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    audio.currentTime = (newProgress / 100) * duration;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value) / 100;
    setVolume(newVolume);
    if (newVolume === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className={`flex flex-col bg-transparent rounded-md pr-3 ${className}`}>
      <audio ref={audioRef} src={src} preload="metadata" />
      
      <style jsx>{`
        input[type=range] {
          -webkit-appearance: none;
          height: 12px;
          border-radius: 6px;
        }
        
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 6px;
          height: 20px;
          border-radius: 30%;
          background-color: var(--color-dark-gray);
          cursor: pointer;
        }
        
        input[type=range]::-moz-range-thumb {
          width: 6px;
          height: 20px;
          border-radius: 30%;
          background-color: var(--color-dark-gray);
          cursor: pointer;
        }
        
        input[type=range].volume-slider::-webkit-slider-thumb {
          width: 6px;
          height: 20px;
        }
        
        input[type=range].volume-slider::-moz-range-thumb {
          width: 6px;
          height: 20px;
        }
      `}</style>
      
      <div className="flex items-center">
        <Button
          type="button"
          onClick={togglePlay}
          variant="ghost"
          size="sm"
          className="text-destructive hover:bg-transparent p-0 mr-4"
        >
          <img 
            src={isPlaying ? pauseIcon : playIcon} 
            alt={isPlaying ? "Pause" : "Play"} 
            width={24}
            height={24}
            className="text-destructive"
            style={{ filter: "invert(17%) sepia(9%) saturate(1094%) hue-rotate(314deg) brightness(94%) contrast(88%)" }}
          />
        </Button>
        
        <span className="text-lg font-normal text-destructive mr-1 min-w-[40px] text-left">{formatTime(currentTime)}</span>
        
        <div className="flex-1 min-w-0">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-4 rounded-full cursor-pointer"
            style={{
              background: `linear-gradient(to right, #e11d48 ${progress}%, rgba(225, 29, 72, 0.2) ${progress}%)`,
            }}
          />
        </div>
        
        <span className="text-lg font-normal text-destructive ml-1 min-w-[40px]">{formatTime(duration)}</span>
        
        <div className="flex items-center ml-3">
          <Button
            type="button"
            onClick={toggleMute}
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-transparent p-3"
          >
            <img 
              src={volumeIcon} 
              alt="Volume" 
              width={24}
              height={24}
            className={isMuted ? "opacity-50" : ""}
            style={{ filter: "invert(17%) sepia(9%) saturate(1094%) hue-rotate(314deg) brightness(94%) contrast(88%)" }}
            />
          </Button>
          
          <div className="w-24 min-w-[96px]">
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume * 100}
              onChange={handleVolumeChange}
              className="w-full h-1 rounded-full cursor-pointer volume-slider"
              style={{
                background: `linear-gradient(to right, #e11d48 ${isMuted ? 0 : volume * 100}%, rgba(225, 29, 72, 0.2) ${isMuted ? 0 : volume * 100}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomAudioPlayer;
