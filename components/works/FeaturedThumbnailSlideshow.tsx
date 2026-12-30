// Homepage slideshow using shared geography artwork.
"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Maximize } from "lucide-react";
import styles from "./FeaturedThumbnailSlideshow.module.css";
import cardStyles from "../selectedWorkCard.module.css";

// Reuse the lightweight 640 × 360 gallery previews; never load full-size artwork here.
// Display order follows the six examples selected for the homepage.
export const featuredThumbnails = [
  { slug: "italys-unesco-sites", title: "Italy’s UNESCO Sites" },
  { slug: "egypt-97-empty", title: "Egypt – 97% Empty" },
  { slug: "lake-victoria", title: "Lake Victoria" },
  { slug: "chinas-big-gamble", title: "China’s Big Gamble" },
  { slug: "nebraska-is-insane", title: "Nebraska Is Insane" },
  { slug: "gaza-strip", title: "Gaza Strip" },
];
const frames = [...featuredThumbnails, featuredThumbnails[0]]; // Repeat the first frame to wrap seamlessly.

export default function FeaturedThumbnailSlideshow({ active, onSelect }: { active: boolean; onSelect: (index: number) => void }) {
  const preview = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  // Pause offscreen or in a background tab, so this behaves like the video previews.
  useEffect(() => {
    const element = preview.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35);
    }, { threshold: [0, 0.35] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  // Resolve the actual frame at the moment of the click. During a transition,
  // use the image under the pointer; keyboard or caption clicks use the dominant frame.
  const openVisibleThumbnail = (event: MouseEvent<HTMLButtonElement>) => {
    const viewport = preview.current;
    if (!viewport) return;
    const bounds = viewport.getBoundingClientRect();
    const pointerInPreview = event.detail > 0 &&
      event.clientX >= bounds.left && event.clientX < bounds.right &&
      event.clientY >= bounds.top && event.clientY < bounds.bottom;
    let bestIndex = 0;
    let bestWidth = -1;
    for (const frame of viewport.querySelectorAll<HTMLElement>("[data-thumbnail-index]")) {
      const rect = frame.getBoundingClientRect();
      const left = Math.max(rect.left, bounds.left);
      const right = Math.min(rect.right, bounds.right);
      const width = Math.max(0, right - left);
      const index = Number(frame.dataset.thumbnailIndex);
      if (pointerInPreview && width > 0 && event.clientX >= left && event.clientX < right) {
        onSelect(index);
        return;
      }
      if (width > bestWidth) {
        bestWidth = width;
        bestIndex = index;
      }
    }
    onSelect(bestIndex);
  };

  return (
    <button
      type="button"
      onClick={openVisibleThumbnail}
      aria-haspopup="dialog"
      aria-label="View the displayed geography thumbnail in full quality"
      className={`${cardStyles.card} group flex-none snap-start self-stretch text-left
                 w-[82%] sm:w-[60%] md:w-[calc((100%-2*1.25rem)/3)]
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE]`}
    >
      <span ref={preview} className={`${cardStyles.media} relative block aspect-video overflow-hidden bg-[#10343A]`}>
        {/* Single image-sized preview: each slide fills the frame, then moves left. */}
        <span
          aria-hidden="true"
          className={styles.track}
          style={{ animationPlayState: active && visible && pageVisible ? "running" : "paused" }}
        >
          {frames.map((item, index) => (
            <span key={item.slug + "-" + index} data-thumbnail-index={index % featuredThumbnails.length} className="relative block h-full w-full shrink-0">
              <Image
                src={`/media/works/geography-thumbnails/preview/${item.slug}.webp`}
                alt=""
                fill
                unoptimized
                loading="eager"
                draggable={false}
                sizes="(min-width: 768px) 33vw, 82vw"
                className="object-cover"
              />
            </span>
          ))}
        </span>

        {/* Match the full-gallery expand affordance. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E23]/30 via-transparent to-transparent" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD3AE]/95 text-[#071E23] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize size={18} />
        </span>
      </span>
      <span className={`${cardStyles.caption} block`}>
        <span className="block text-sm font-semibold uppercase tracking-wide text-[#F4EFE6] md:text-base">
          Geography Thumbnails
        </span>
        <span className="mt-1 block max-w-[38ch] text-sm leading-relaxed text-[#A9C0BB] md:text-base">
          High-impact map-based thumbnails for geography, history and documentary storytelling.
        </span>
      </span>
    </button>
  );
}
