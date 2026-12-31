// Shared search and social metadata for the portfolio.
export const siteName = "Create New Studio";
export const siteUrl = "https://createnew.studio";
export const siteDescription = "Create New Studio crafts cinematic map animations, motion graphics, documentary video editing, real estate animations and geography thumbnails for creators and brands.";

export const socialDescription = "Map animation & motion graphics studio.";

export const socialImage = {
  url: "/media/brand/social-preview.jpg?v=2",
  width: 1200,
  height: 630,
  alt: "Create New Studio logo and studio name — map animation and motion graphics.",
};

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/media/brand/create-new-logo.png`,
  description: siteDescription,
  email: "hello@createnew.studio",
  sameAs: [
    "https://www.youtube.com/@CREATE__NEW4",
    "https://www.instagram.com/create__new4/",
    "https://www.linkedin.com/in/create-new/",
  ],
};
