// Documentary map video data and gallery order.
import LongVideos from "./LongVideos";

// Portfolio cards use local 16:9 posters stored in public/media/works/documentary-maps.
// The array order determines the order displayed on the Works page.
const documentaryVideos = [
  // Featured samples, in the studio's preferred showcase order.
  {
    title: "Venezuela: Geopolitical Map Animation",
    poster: "/media/works/documentary-maps/venezuela-geopolitics.jpg",
    url: "https://youtu.be/EH3pwqKMIvI"
  },
  {
    title: "Cinematic Iran Map Animation",
    poster: "/media/works/documentary-maps/cinematic-iran-map.jpg",
    url: "https://youtu.be/JoPHcxGGSeI"
  },
  {
    title: "Animated Routes & Global Connections",
    poster: "/media/works/documentary-maps/global-connections.jpg",
    url: "https://youtu.be/XlUkkz6Kdns"
  },
  {
    title: "Editorial Documentary Maps",
    poster: "/media/works/documentary-maps/editorial-documentary-maps.jpg",
    url: "https://youtu.be/WWkZPi3iDOQ"
  },
  {
    title: "Southern Africa: Historical Map Animation",
    poster: "/media/works/documentary-maps/southern-africa-history.jpg",
    url: "https://youtu.be/MLzDGxBt2zI"
  },
  {
    title: "Strategic Geography & Regional Map Animation",
    poster: "/media/works/documentary-maps/strategic-geography.jpg",
    url: "https://youtu.be/3SVmwCo_CrA"
  },
  {
    title: "Vox-Style Geographic Animation",
    poster: "/media/works/documentary-maps/vox-style-geography.jpg",
    url: "https://youtu.be/6Y62man9mhA"
  },
  // Standalone and silent clips appear after the featured samples.
  {
    title: "Middle East & North Africa Map Animation",
    poster: "/media/works/documentary-maps/middle-east-north-africa.jpg",
    url: "https://youtu.be/9PzYtJYkUpU"
  },
  {
    title: "Taiwan Strait Map Animation",
    poster: "/media/works/documentary-maps/taiwan-strait.jpg",
    url: "https://youtu.be/1N73bhhXyS0"
  },
  // Confirmed silent by the studio; keep this clip last.
  {
    title: "Geopolitical Borders & Territories",
    poster: "/media/works/documentary-maps/geopolitical-borders.jpg",
    url: "https://youtu.be/YI3d8a9XE5w"
  }
];

export default function DocumentaryMapVideos() {
  return (
    <LongVideos
      title="Documentary Map Animation"
      description="Custom cartography, geographic visuals and map styles."
      videos={documentaryVideos}
    />
  );
}
