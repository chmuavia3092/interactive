import {useEffect, useRef, useState} from 'react';

const VIDEO_URL = '/assets/hero/hero.mp4';

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    // Touch devices cannot hover, so let the reel run on its own there.
    if (!window.matchMedia('(hover: hover)').matches) {
      video.play().catch(() => {});
    }
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    setPlaying(true);
    video.play().catch(() => setPlaying(false));
  };

  const pause = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-y-0 right-0 w-full md:w-[60%]"
        onMouseEnter={play}
        onMouseLeave={pause}
        onTouchStart={play}
      >
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-[50%_28%] md:object-center"
        />

        {/* Blends the reel into the white page and keeps the copy readable. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/35 to-transparent md:bg-gradient-to-r md:from-white md:via-white/25 md:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />

        <span
          className="pointer-events-none absolute bottom-6 right-6 hidden text-[10px] uppercase tracking-[0.22em] text-black/35 md:block"
          style={{transition: 'opacity 0.3s ease', opacity: playing ? 0.45 : 1}}
        >
          {playing ? 'Now playing' : 'Hover to play'}
        </span>
      </div>
    </div>
  );
}
