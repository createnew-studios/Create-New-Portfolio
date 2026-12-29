import LongVideos from "./LongVideos";

// Motion Graphics portfolio, ordered with the newest featured project first.
// Use the official YouTube poster until an original-resolution still is supplied.
const motionGraphicsVideos = [
  {
    title: "Cinematic Motion Graphics",
    poster: "https://i.ytimg.com/vi/SWSb0-KKYh4/hqdefault.jpg",
    url: "https://youtu.be/SWSb0-KKYh4",
  },
  {
    title: "Investigative Documentary Motion Graphics",
    poster: "https://i.ytimg.com/vi/CpH_TvgSc5I/hqdefault.jpg",
    url: "https://youtu.be/CpH_TvgSc5I",
  },
  {
    title: "Motion Graphics Showcase",
    poster: "https://i.ytimg.com/vi/hmm10HY6Nuc/hqdefault.jpg",
    url: "https://youtu.be/hmm10HY6Nuc",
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
