// Shared full-resolution geography artwork viewer.
"use client";

import Image from "next/image";
import MediaModal from "./MediaModal";

type ThumbnailItem = { slug: string; title: string };

// Shared by the homepage slideshow and the complete Works gallery: the original
// image is loaded only when the viewer opens, keeping the card preview lightweight.
export default function GeographyThumbnailModal({
  items,
  index,
  onClose,
  onChange,
}: {
  items: readonly ThumbnailItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const item = items[index];
  return (
    <MediaModal
      title={item.title}
      onClose={onClose}
      onPrevious={() => onChange((index + items.length - 1) % items.length)}
      onNext={() => onChange((index + 1) % items.length)}
      hasPrevious={items.length > 1}
      hasNext={items.length > 1}
    >
      {/* Leave the artwork unobstructed; the counter sits below it. */}
      <div className="flex w-full flex-col bg-[#111111]">
        <div className="relative aspect-video w-full bg-black">
          <Image
            key={item.slug}
            src={`/media/works/geography-thumbnails/full/${item.slug}.webp`}
            alt={item.title}
            fill
            unoptimized
            loading="eager"
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <div className="flex justify-center border-t border-white/10 px-4 py-2.5">
          <span className="text-xs text-white/60">{index + 1} / {items.length}</span>
        </div>
      </div>
    </MediaModal>
  );
}
