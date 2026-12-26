"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./FeaturedThumbnailSlideshow.module.css";

// Reuse the lightweight 640 × 360 gallery previews; never load full-size artwork here.
// Display order follows the six examples selected for the homepage.
const slides = ["08", "10", "13", "02", "30", "20"];
const frames = [...slides, slides[0]]; // Duplicate the opening image for a seamless wrap.

export default function FeaturedThumbnailSlideshow({ active }: { active: boolean }) {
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

  return (
    <a
      href="/works#geography-thumbnails"
      onClick={() => window.dispatchEvent(new Event("create-new:leave-showreel"))}
      aria-label="View the full geography thumbnail gallery"
      className="group block flex-none snap-start self-start text-left
                 w-[82%] sm:w-[60%] md:w-[calc((100%-2*1.25rem)/3)]
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE]"
    >
      <span ref={preview} className="relative block aspect-video overflow-hidden bg-[#10343A]">
        {/* Single image-sized preview: each slide fills the frame, then moves left. */}
        <span
          aria-hidden="true"
          className={styles.track}
          style={{ animationPlayState: active && visible && pageVisible ? "running" : "paused" }}
        >
          {frames.map((id, index) => (
            <span key={id + "-" + index} className="relative block h-full w-full shrink-0">
              <Image
                src={`/geographyThumbnails/preview/geography-thumbnail-${id}.webp`}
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

        {/* A link affordance instead of the video play icon. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E23]/30 via-transparent to-transparent" />
        <span aria-hidden="true" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD3AE]/95 text-[#071E23] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </span>
      <span className="mt-4 block">
        <span className="block text-sm font-semibold uppercase tracking-wide text-[#F4EFE6] md:text-base">
          Geography Thumbnails
        </span>
        <span className="mt-1 block max-w-[38ch] text-sm leading-relaxed text-[#A9C0BB] md:text-base">
          High-impact map-based thumbnails for geography, history and documentary storytelling.
        </span>
      </span>
    </a>
  );
}
