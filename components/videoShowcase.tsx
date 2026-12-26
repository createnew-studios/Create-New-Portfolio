
"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import cardStyles from "./selectedWorkCard.module.css";
import MediaModal from "./works/MediaModal";
import FeaturedThumbnailSlideshow, { featuredThumbnails } from "./works/FeaturedThumbnailSlideshow";
import GeographyThumbnailModal from "./works/GeographyThumbnailModal";
import { YouTubePlayer } from "./works/LongVideos";

type VideoItem = {
  id: string;
  title: string;
  description: string;
  // A poster-only card is supported until its local video preview is available.
  videoSrc?: string;
  youtubeUrl: string;
  poster?: string;
};

// Homepage highlights only. Add approved new projects here in display order.
// Full portfolio remains on the /works page.
const VIDEOS: VideoItem[] = [
  {
    id: "congo-documentary",
    title: "Congo Documentary Map Animation",
    description: "Map-based visual storytelling for La Minute Géographie’s documentary on the Congo.",
    // Silent, lightweight one-minute preview from the studio’s supplied footage.
    videoSrc: "/videoEditingService/congo-documentary-preview.mp4",
    youtubeUrl: "https://youtu.be/HYQ4qJeYF38",
    poster: "/videoEditingService/congo-documentary-poster.jpg",
  },
  {
    // Lightweight first-minute loop; full film opens in the shared video modal.
    id: "atlanta-marathon",
    title: "Marathon Route Animation",
    description: "Animated Atlanta marathon course with aerial maps, landmarks and elevation profiles.",
    videoSrc: "/videoEditingService/atlanta-marathon-preview.mp4",
    youtubeUrl: "https://youtu.be/7CM8A44kArU",
    poster: "/videoEditingService/atlanta-marathon-poster.jpg",
  },
  {
    id: "hawaii-luxury-mansion",
    title: "Real Estate Animation",
    description: "Cinematic property visuals and animated location maps for a luxury Hawaii mansion.",
    videoSrc: "/videoEditingService/hawaii-luxury-mansion-preview.mp4",
    youtubeUrl: "https://youtu.be/qnG0L6hT3m0",
    poster: "/realEstateVideos/hawaii-luxury-mansion.jpg",
  },
  {
    id: "map-animation",
    title: "Map Animation",
    description: "Custom geographic storytelling with cinematic map motion.",
    // Silent 60-second preview; the full film opens through the YouTube modal.
    videoSrc: "/videoEditingService/map-animation-preview.mp4",
    youtubeUrl: "https://youtu.be/_89YYh8vEWQ",
  },
  {
    // Lightweight muted preview from the supplied original; full video opens in the shared modal.
    id: "fansy-map-animation",
    title: "Fansy Map Animation",
    description: "Expressive geography storytelling with cinematic map motion inspired by GeoGlobeTales.",
    videoSrc: "/videoEditingService/fansy-map-animation-preview.mp4",
    youtubeUrl: "https://youtu.be/HraZwPDYzVE",
    poster: "/videoEditingService/fansy-map-animation-poster.jpg",
  },
];

const PER_PAGE = 3;
// The slideshow has its own image viewer, separate from video modal navigation.
const ITEM_COUNT = VIDEOS.length + 1;
const PAGE_COUNT = Math.ceil(ITEM_COUNT / PER_PAGE);
const GAP = "1.25rem";

/* -------------------------------------------------------------------------- */
/* Video card                                                                 */
/* -------------------------------------------------------------------------- */

const VideoCard = memo(function VideoCard({
  video,
  active,
  onSelect,
}: {
  video: VideoItem;
  active: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [visible, setVisible] = useState(false);

  // Play only visible previews, including cards reached by swiping on mobile.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35);
    }, { threshold: [0, 0.35] });
    observer.observe(el);
    return () => observer.disconnect();
  }, [video.videoSrc]);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && visible && !reduceMotion) el.play().catch(() => {});
    else el.pause();
  }, [active, visible, reduceMotion]);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Watch ${video.title} in full quality`}
      aria-haspopup="dialog"
      className={`${cardStyles.card} group flex-none snap-start self-stretch text-left
                 w-[82%] sm:w-[60%]
                 md:w-[calc((100%-2*1.25rem)/3)]
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE]`}
    >
      <span className={`${cardStyles.media} relative block aspect-video overflow-hidden bg-[#10343A]`}>
        {video.videoSrc ? (
        <video
          ref={ref}
          src={`${video.videoSrc}#t=0.1`}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out
                     group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        ) : video.poster ? (
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 82vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : null}

        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E23]/60 via-transparent to-transparent
                     opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <span
          aria-hidden
          className={`absolute right-3 top-3 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full
                     bg-[#FFD3AE]/95 text-[#071E23] backdrop-blur transition-all duration-300
                     group-hover:translate-y-0 group-hover:opacity-100 ${video.videoSrc ? "opacity-0" : "opacity-100"}`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6v12l10-6z" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </span>

      <span className={`${cardStyles.caption} block`}>
        <span className="block text-sm font-semibold uppercase tracking-wide text-[#F4EFE6] md:text-base">
          {video.title}
        </span>
        <span className="mt-1 block max-w-[38ch] text-sm leading-relaxed text-[#A9C0BB] md:text-base">
          {video.description}
        </span>
      </span>
    </button>
  );
});

/* -------------------------------------------------------------------------- */
/* Arrow button                                                               */
/* -------------------------------------------------------------------------- */

function ArrowButton({
  direction,
  visible,
  onClick,
}: {
  direction: "prev" | "next";
  visible: boolean;
  onClick: () => void;
}) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={isPrev ? "Show previous projects" : "Show next projects"}
      className={`pointer-events-auto absolute top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center
                  rounded-full border border-[#A9C0BB]/30 bg-[#10343A]/90 text-[#F4EFE6] backdrop-blur-md
                  transition-all duration-300 ease-out
                  hover:scale-105 hover:border-[#FFD3AE] hover:bg-[#FFD3AE] hover:text-[#071E23]
                  active:scale-95
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD3AE]
                  ${isPrev ? "left-3" : "right-3"}
                  ${visible ? "opacity-100" : "pointer-events-none invisible scale-90 opacity-0"}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${isPrev ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

type VideoShowcaseProps = {
  id?: string;
  className?: string;
};

export default function VideoShowcase({
  id,
  className = "",
}: VideoShowcaseProps) {
  const [page, setPage] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [thumbnailIndex, setThumbnailIndex] = useState<number | null>(null);
  const activeVideo = activeIndex === null ? null : VIDEOS[activeIndex];
  // Pause every homepage preview while either kind of shared media viewer is open.
  const previewsActive = activeIndex === null && thumbnailIndex === null;

  // Use the Works page modal for full-quality playback; pause preview loops while open.
  const openVideo = (index: number) => setActiveIndex(index);
  const closeVideo = () => {
    if (activeIndex !== null) setPage(Math.floor(activeIndex / PER_PAGE));
    setActiveIndex(null);
  };
  const navigateVideo = (direction: number) => {
    setActiveIndex((current) => current === null ? null : Math.max(0, Math.min(VIDEOS.length - 1, current + direction)));
  };

  const goNext = useCallback(
    () => setPage((p) => Math.min(p + 1, PAGE_COUNT - 1)),
    []
  );

  const goPrev = useCallback(
    () => setPage((p) => Math.max(p - 1, 0)),
    []
  );

  // Align the final partial page to the right so it still displays a full row.
  const firstVisibleIndex = Math.min(page * PER_PAGE, Math.max(0, ITEM_COUNT - PER_PAGE));
  const translate = `calc(${-firstVisibleIndex * 100 / PER_PAGE}% - ${firstVisibleIndex / PER_PAGE} * ${GAP})`;

  return (
    <section
      id={id}
      className={`bg-[#071E23] px-5 py-16 text-[#F4EFE6] md:px-5 ${className}`}
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h2 className="text-5xl font-medium uppercase leading-none tracking-tighter text-[#F4EFE6] md:text-6xl">
            Selected Works
          </h2>

          {/* Open the complete Works page, using the same destination as the navigation. */}
          <a
            href="/works"
            onClick={() => window.dispatchEvent(new Event("create-new:leave-showreel"))}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#FFD3AE]/45 px-4 py-3 text-sm font-medium text-[#FFD3AE] transition-colors duration-300 hover:border-[#FFD3AE] hover:bg-[#FFD3AE] hover:text-[#071E23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE] md:px-5 md:text-base"
          >
            See All Projects
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </header>

        <div className="relative">
          <div className="snap-x snap-mandatory overflow-x-auto md:snap-none md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              className="flex gap-5 transition-transform duration-[1050ms] ease-[cubic-bezier(0.45,0,0.2,1)]
                         will-change-transform motion-reduce:transition-none
                         md:[transform:translate3d(var(--x),0,0)]"
              style={{ "--x": translate } as React.CSSProperties}
            >
              {VIDEOS.map((video, i) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  active={previewsActive}
                  onSelect={() => openVideo(i)}
                />
              ))}
              {/* The final project card showcases the geography artwork collection. */}
              <FeaturedThumbnailSlideshow active={previewsActive} onSelect={setThumbnailIndex} />
            </div>
          </div>

          <div className="pointer-events-none absolute left-0 top-0 hidden w-full md:block">
            <div aria-hidden className="invisible aspect-video w-[calc((100%-2*1.25rem)/3)]" />
            <ArrowButton direction="prev" visible={page > 0} onClick={goPrev} />
            <ArrowButton direction="next" visible={page < PAGE_COUNT - 1} onClick={goNext} />
          </div>
        </div>
      </div>

      {/* Open the selected artwork directly, without leaving the homepage. */}
      {thumbnailIndex !== null && (
        <GeographyThumbnailModal
          items={featuredThumbnails}
          index={thumbnailIndex}
          onClose={() => setThumbnailIndex(null)}
          onChange={setThumbnailIndex}
        />
      )}

      {/* Full-quality YouTube playback matches the long-form Works gallery. */}
      {activeVideo && activeIndex !== null && (
        <MediaModal
          title={activeVideo.title}
          onClose={closeVideo}
          onPrevious={() => navigateVideo(-1)}
          onNext={() => navigateVideo(1)}
          hasPrevious={activeIndex > 0}
          hasNext={activeIndex < VIDEOS.length - 1}
        >
          <YouTubePlayer key={activeVideo.id} item={{ title: activeVideo.title, url: activeVideo.youtubeUrl }} />
        </MediaModal>
      )}
    </section>
  );
}
