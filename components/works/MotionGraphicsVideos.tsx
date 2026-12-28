import LongVideos from "./LongVideos";

// Motion Graphics portfolio. Keep the remaining slots for upcoming projects.
// Use the official YouTube poster until an original-resolution still is supplied.
const motionGraphicsVideos = [
  {
    title: "Investigative Documentary Motion Graphics",
    poster: "https://i.ytimg.com/vi/CpH_TvgSc5I/hqdefault.jpg",
    url: "https://youtu.be/CpH_TvgSc5I",
  },
  { title: "Coming soon", poster: "", url: "", placeholder: true },
  { title: "Coming soon", poster: "", url: "", placeholder: true },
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
