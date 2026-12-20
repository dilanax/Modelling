import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { showreelVideos } from "../data/modelData";

function VideoCard({ reel, index }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col overflow-hidden rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] shadow-xl transition-all duration-300 hover:border-[var(--accent)]"
    >
      {/* Autoplaying Video Frame */}
      <div
        onClick={togglePlay}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[var(--bg-primary)]"
      >
        <video
          ref={videoRef}
          src={reel.src}
          poster={reel.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Subtle Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />

        {/* Top Live Status Pill */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3 py-1 text-[11px] font-bold tracking-wider text-[#F5F0E6] uppercase backdrop-blur-md">
            <span
              className={`h-2 w-2 rounded-full bg-[var(--accent)] ${
                isPlaying ? "animate-pulse" : "opacity-50"
              }`}
            />
            <span>{isPlaying ? "Autoplay Live" : "Paused"}</span>
          </span>
        </div>

        {/* Bottom Controls Bar */}
        <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 text-xs font-semibold tracking-wider text-[#F5F0E6] uppercase backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Play</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F5F0E6] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={`Fullscreen ${reel.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F5F0E6] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Metadata & Description */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-bold tracking-widest text-[var(--accent)] uppercase">
            {reel.eyebrow}
          </p>
          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] uppercase">
            {reel.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
            {reel.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {reel.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{reel.location}</span>
          </span>
          <span className="text-[var(--text-primary)]">{reel.category}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function VideoShowcase() {
  return (
    <section
      id="reel"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 transition-colors duration-300 md:py-32"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        className="pointer-events-none absolute top-1/2 -left-40 h-[420px] w-[420px] -translate-y-1/2 rounded-full blur-[130px]"
        style={{ backgroundColor: "var(--glow-accent)" }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-widest text-[var(--accent)] uppercase">
              Motion &amp; Casting Reels
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Runway &amp; Studio Film
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-sm bg-[var(--accent)] px-6 py-3.5 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase transition-all duration-300 hover:bg-[var(--accent-hover)]"
          >
            <span>Book for Runway</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* All Reels Visible Together in an Autoplaying Gallery */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {showreelVideos.map((reel, index) => (
            <VideoCard key={reel.id} reel={reel} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
