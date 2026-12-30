// Motion graphics data and official YouTube poster variants.
import LongVideos from "./LongVideos";

// Motion Graphics portfolio, displayed in the studio's preferred order.
// Prefer YouTube's original maximum-resolution poster; fall back to SD/HQ if unavailable.
const motionGraphicsVideos = [
  {
    title: "Cinematic Motion Graphics",
    poster: "https://i.ytimg.com/vi/SWSb0-KKYh4/maxresdefault.jpg",
    posterFallbacks: [
      "https://i.ytimg.com/vi/SWSb0-KKYh4/sddefault.jpg",
      "https://i.ytimg.com/vi/SWSb0-KKYh4/hqdefault.jpg",
    ],
    url: "https://youtu.be/SWSb0-KKYh4",
  },
  {
    title: "Motion Graphics & Visual Storytelling",
    poster: "https://i.ytimg.com/vi/QxCkPkIOTUM/maxresdefault.jpg",
    posterFallbacks: [
      "https://i.ytimg.com/vi/QxCkPkIOTUM/sddefault.jpg",
      "https://i.ytimg.com/vi/QxCkPkIOTUM/hqdefault.jpg",
    ],
    url: "https://youtu.be/QxCkPkIOTUM",
  },
  {
    title: "Motion Graphics Showcase",
    poster: "https://i.ytimg.com/vi/hmm10HY6Nuc/maxresdefault.jpg",
    posterFallbacks: [
      "https://i.ytimg.com/vi/hmm10HY6Nuc/sddefault.jpg",
      "https://i.ytimg.com/vi/hmm10HY6Nuc/hqdefault.jpg",
    ],
    url: "https://youtu.be/hmm10HY6Nuc",
  },
  {
    title: "Investigative Documentary Motion Graphics",
    poster: "https://i.ytimg.com/vi/CpH_TvgSc5I/maxresdefault.jpg",
    posterFallbacks: [
      "https://i.ytimg.com/vi/CpH_TvgSc5I/sddefault.jpg",
      "https://i.ytimg.com/vi/CpH_TvgSc5I/hqdefault.jpg",
    ],
    url: "https://youtu.be/CpH_TvgSc5I",
  },
  {
    title: "Creative Motion Design",
    poster: "https://i.ytimg.com/vi/9zMTrNP84nc/maxresdefault.jpg",
    posterFallbacks: [
      "https://i.ytimg.com/vi/9zMTrNP84nc/sddefault.jpg",
      "https://i.ytimg.com/vi/9zMTrNP84nc/hqdefault.jpg",
    ],
    url: "https://youtu.be/9zMTrNP84nc",
  },
];

export default function MotionGraphicsVideos() {
  return (
    <LongVideos
      title="Motion Graphics"
      description="Cinematic motion and creative editing."
      videos={motionGraphicsVideos}
    />
  );
}
