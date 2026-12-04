import {useCallback, useEffect, useRef} from 'react';

const VIDEO_URL =
  '/assets/aistudio/Character_rotating_left_to_right_dc0fd246_8d33189f.mp4';
const SENSITIVITY = 0.8;

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      const currentX = e.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      if (delta === 0) {
        return;
      }

      const width = window.innerWidth || 1;
      const offset = (delta / width) * SENSITIVITY * video.duration;
      const nextTime = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + offset),
      );
      targetTimeRef.current = nextTime;

      if (!isSeekingRef.current && !video.seeking) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.015) {
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full pointer-events-none"
        style={{
          objectFit: 'cover',
          objectPosition: 'center center',
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-t from-white/90 via-white/45 to-transparent md:bg-gradient-to-r md:from-white/85 md:via-white/35 md:to-transparent"
      />
    </>
  );
}
