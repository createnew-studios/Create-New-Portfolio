"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import styles from "./clientTestimonials.module.css";

type Review = { quote?: string; name: string; detail?: string };

// Add the remaining clients' approved feedback when it is received.
const reviews: Review[] = [
  {
    "quote": "Great job!! 10/10 would recommend. Can't wait to work more with him. Did exactly what I asked and took the time to get to know my vision for the project. He even did multiple revisions to make sure I was happy. Could not be more pleased with this work!",
    "name": "cenglish972",
    "detail": "On Fiverr"
  },
  {
    "quote": "Professional and fast!",
    "name": "alextamas2024",
    "detail": "On Fiverr"
  },
  {
    "quote": "very good work, and active communication",
    "name": "alilmi",
    "detail": "On Fiverr"
  },
  {
    "quote": "Great experience everything delivered on time and with details.",
    "name": "kosmet",
    "detail": "On Fiverr"
  },
  {
    "name": "Hasnain",
    "detail": "TopQuest"
  },
  {
    "name": "Gabriel Villaret",
    "detail": "La Minute Géographie"
  },
  {
    "name": "Shabaaz",
    "detail": "Glore"
  },
  {
    "name": "Geo Vantra",
    "detail": "YouTube"
  },
  {
    "name": "Lifemap Insights",
    "detail": "YouTube"
  },
  {
    "name": "Atlanta Track Club",
    "detail": "YouTube"
  },
  {
    "name": "Unmapped Geography",
    "detail": "YouTube"
  },
  {
    "name": "Talk Of The Globe",
    "detail": "YouTube"
  },
  {
    "name": "The Hidden Atlas",
    "detail": "YouTube"
  }
];


// Only approved, written testimonials appear in the public review carousel.
// Pending clients above remain ready for future feedback, without placeholder quotes.
const publishedReviews = reviews.filter((item): item is Review & { quote: string } => Boolean(item.quote?.trim()));

function ReviewContent({ item }: { item: Review & { quote: string } }) {
  const initial = item.name.trim().charAt(0).toUpperCase();
  return (
    <>
      <Quote aria-hidden="true" className={styles.quoteIcon} size={32} strokeWidth={1.5} />
      <blockquote className={styles.quote}>
        {item.quote}
      </blockquote>
      <div className={styles.attribution}>
        {/* A simple initial, not an invented client portrait or rating. */}
        <span aria-hidden="true" className={styles.initial}>{initial}</span>
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-[#F4EFE6] sm:text-base">{item.name}</p>
          {item.detail && <p className="mt-1 text-sm text-[#A9C0BB]">{item.detail}</p>}
        </div>
      </div>
    </>
  );
}

// Center card is readable; adjacent cards offer a subtle stacked preview.
// Motion values live here so the animation can be adjusted independently.
const position = (offset: number) => ({
  x: `${offset * 88}%`,
  scale: offset === 0 ? 1 : 0.86,
  opacity: offset === 0 ? 1 : 0.46,
});

export default function ClientTestimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const count = publishedReviews.length;

  const move = (step: number) => {
    if (count < 2) return;
    setDirection(step);
    setIndex((current) => (current + step + count) % count);
  };

  if (!count) return null;

  // A centered card and up to two distinct neighboring reviews.
  const slots = (count > 2 ? [-1, 0, 1] : count === 2 ? [0, 1] : [0]).map((offset) => ({
    offset,
    item: publishedReviews[(index + offset + count) % count],
  }));

  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[#071E23] px-6 py-20 text-[#F4EFE6]"
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-7xl">
        {/* Same section heading and initial scroll reveal as the rest of the homepage. */}
        <div data-reveal="up" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-4 text-sm text-[#A9C0BB]">• Client testimonials</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              What clients <span className="text-[#A9C0BB]">say.</span>
            </h2>
          </div>
          {count > 1 && (
            <div className="flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous review" className={styles.arrow}>
                <ArrowLeft size={20} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next review" className={styles.arrow}>
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>

        <motion.div
          data-reveal="fade"
          data-reveal-delay="1"
          className={styles.stage}
          tabIndex={0}
          aria-label="Review carousel, use left and right arrow keys"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
          onPanEnd={(_, info) => {
            // A deliberate horizontal swipe changes one review; vertical scrolling stays native.
            if (Math.abs(info.offset.x) > 45 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
              move(info.offset.x < 0 ? 1 : -1);
            }
          }}
        >
          {/* Invisible overlapping copies reserve the height of the longest quote.
              That prevents layout jumps as reviews of different lengths are browsed. */}
          <div className={styles.measurement} aria-hidden="true">
            {publishedReviews.map((item) => (
              <div key={item.name} className={styles.card}><ReviewContent item={item} /></div>
            ))}
          </div>

          {/* Keyed cards slide, gently scale and fade. No severe 3D rotation or clipping. */}
          <AnimatePresence initial={false} custom={direction}>
            {slots.map(({ item, offset }) => (
              <motion.div
                key={item.name}
                initial={reduced ? false : position(offset === 0 ? direction : offset * 1.7)}
                animate={position(offset)}
                variants={{ leave: (step: number) => ({ opacity: 0, x: `${-step * 150}%`, scale: 0.78 }) }}
                exit="leave"
                transition={transition}
                style={{ zIndex: offset === 0 ? 3 : 1 }}
                className={`${styles.card} ${styles.slide} ${offset === 0 ? styles.active : ""}`}
                aria-hidden={offset !== 0}
                data-active-review={offset === 0 ? "true" : undefined}
              >
                <ReviewContent item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Compact direct navigation with an accessible live review count. */}
        <div className="mt-4 flex items-center justify-center gap-3">
          {publishedReviews.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show review by ${item.name}`}
              aria-current={i === index ? "true" : undefined}
              className={styles.dot}
              onClick={() => {
                setDirection(i >= index ? 1 : -1);
                setIndex(i);
              }}
            />
          ))}
          <p className="ml-2 text-xs tabular-nums text-[#A9C0BB]" aria-live="polite">
            {index + 1} / {count}
          </p>
        </div>
      </div>
    </section>
  );
}
