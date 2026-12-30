// Real estate video data and gallery order.
import LongVideos from "./LongVideos";

// Real estate portfolio videos, shown in the studio's preferred order.
// Local 16:9 posters are stored in public/media/works/real-estate; the new project uses its official YouTube poster.
const realEstateVideos = [
  {
    title: "Real Estate Animation Showreel",
    poster: "/media/works/real-estate/real-estate-showreel.jpg",
    url: "https://youtu.be/etUM_GKxEEU",
  },
  {
    title: "Real Estate Map Animation",
    poster: "https://i.ytimg.com/vi/rf1uyHNC8x8/hqdefault.jpg",
    url: "https://youtu.be/rf1uyHNC8x8",
  },
  {
    title: "Property & Neighborhood Mapping",
    poster: "/media/works/real-estate/property-neighborhood-mapping.jpg",
    url: "https://youtu.be/AVWMoYU1Mbw",
  },
  {
    title: "Aerial Land & Property Boundaries",
    poster: "/media/works/real-estate/aerial-land-boundaries.jpg",
    url: "https://youtu.be/Kf9u90eK_AU",
  },
  {
    title: "Land for Sale: Parcel Visualization",
    poster: "/media/works/real-estate/land-parcel-visualization.jpg",
    url: "https://youtu.be/H5DYdyq8VSk",
  },
  {
    title: "3D Terrain & Location Animation",
    poster: "/media/works/real-estate/3d-terrain-location.jpg",
    url: "https://youtu.be/Or10lWVEsLc",
  },
  {
    title: "Hawaii Luxury Mansion Showcase",
    poster: "/media/works/real-estate/hawaii-luxury-mansion.jpg",
    url: "https://youtu.be/qnG0L6hT3m0",
  },
  {
    title: "Google Earth Property Visualization",
    poster: "/media/works/real-estate/google-earth-property.jpg",
    url: "https://youtu.be/Q68Kv5IKJw0",
  }
];

export default function RealEstateVideos() {
  return (
    <LongVideos
      title="Real Estate"
      description="Property and location animations."
      videos={realEstateVideos}
    />
  );
}
