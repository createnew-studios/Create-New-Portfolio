# Asset migration log

Baseline commit: `f02d5b49075cf0f24fe3443a1f089099ea2d37e4`.

The original media blobs are reused without conversion or compression. The current website has no imports of the retired components; their prior code and assets remain recoverable in Git history. These deletions reduce the checked-out working tree, not historical Git storage.

## Renamed or relocated assets

| Previous path | New path |
|---|---|
| `public/CnLogo1.png` | `public/media/brand/create-new-logo.png` |
| `public/clientLogos/atlanta-track-club.jpg` | `public/media/clients/atlanta-track-club.jpg` |
| `public/clientLogos/eleventh-hour-motion-pictures.png` | `public/media/clients/eleventh-hour-motion-pictures.png` |
| `public/clientLogos/geovantra.jpg` | `public/media/clients/geo-vantra.jpg` |
| `public/clientLogos/glore.jpg` | `public/media/clients/glore.jpg` |
| `public/clientLogos/la-minute-geographie.jpg` | `public/media/clients/la-minute-geographie.jpg` |
| `public/clientLogos/life-map-insights.jpg` | `public/media/clients/life-map-insights.jpg` |
| `public/clientLogos/talk-of-the-globe.jpg` | `public/media/clients/talk-of-the-globe.jpg` |
| `public/clientLogos/the-hidden-atlas.jpg` | `public/media/clients/the-hidden-atlas.jpg` |
| `public/clientLogos/topquest.jpg` | `public/media/clients/topquest.jpg` |
| `public/clientLogos/unmappedgeo.jpg` | `public/media/clients/unmapped-geography.jpg` |
| `public/documentaryMapVideos/cinematic-iran-map.jpg` | `public/media/works/documentary-maps/cinematic-iran-map.jpg` |
| `public/documentaryMapVideos/editorial-documentary-maps.jpg` | `public/media/works/documentary-maps/editorial-documentary-maps.jpg` |
| `public/documentaryMapVideos/geopolitical-borders.jpg` | `public/media/works/documentary-maps/geopolitical-borders.jpg` |
| `public/documentaryMapVideos/global-connections.jpg` | `public/media/works/documentary-maps/global-connections.jpg` |
| `public/documentaryMapVideos/middle-east-north-africa.jpg` | `public/media/works/documentary-maps/middle-east-north-africa.jpg` |
| `public/documentaryMapVideos/southern-africa-history.jpg` | `public/media/works/documentary-maps/southern-africa-history.jpg` |
| `public/documentaryMapVideos/strategic-geography.jpg` | `public/media/works/documentary-maps/strategic-geography.jpg` |
| `public/documentaryMapVideos/taiwan-strait.jpg` | `public/media/works/documentary-maps/taiwan-strait.jpg` |
| `public/documentaryMapVideos/venezuela-geopolitics.jpg` | `public/media/works/documentary-maps/venezuela-geopolitics.jpg` |
| `public/documentaryMapVideos/vox-style-geography.jpg` | `public/media/works/documentary-maps/vox-style-geography.jpg` |
| `public/geographyThumbnails/full/geography-thumbnail-01.webp` | `public/media/works/geography-thumbnails/full/aral-sea.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-02.webp` | `public/media/works/geography-thumbnails/full/chinas-big-gamble.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-03.webp` | `public/media/works/geography-thumbnails/full/did-hungary-really-change.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-04.webp` | `public/media/works/geography-thumbnails/full/indiana-is-insane.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-05.webp` | `public/media/works/geography-thumbnails/full/argentina-is-extreme.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-06.webp` | `public/media/works/geography-thumbnails/full/north-korea-red-map.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-07.webp` | `public/media/works/geography-thumbnails/full/north-korea-orange-map.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-08.webp` | `public/media/works/geography-thumbnails/full/italys-unesco-sites.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-09.webp` | `public/media/works/geography-thumbnails/full/france.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-10.webp` | `public/media/works/geography-thumbnails/full/egypt-97-empty.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-11.webp` | `public/media/works/geography-thumbnails/full/the-first-world-war.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-12.webp` | `public/media/works/geography-thumbnails/full/second-world-war.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-13.webp` | `public/media/works/geography-thumbnails/full/lake-victoria.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-14.webp` | `public/media/works/geography-thumbnails/full/iran-orange-map.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-15.webp` | `public/media/works/geography-thumbnails/full/iran-green-map.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-16.webp` | `public/media/works/geography-thumbnails/full/america.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-17.webp` | `public/media/works/geography-thumbnails/full/japan.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-18.webp` | `public/media/works/geography-thumbnails/full/five-regions-of-asia.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-19.webp` | `public/media/works/geography-thumbnails/full/uruguay.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-20.webp` | `public/media/works/geography-thumbnails/full/gaza-strip.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-21.webp` | `public/media/works/geography-thumbnails/full/28-geography-facts.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-22.webp` | `public/media/works/geography-thumbnails/full/tennessee.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-23.webp` | `public/media/works/geography-thumbnails/full/transnistria.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-24.webp` | `public/media/works/geography-thumbnails/full/canada.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-25.webp` | `public/media/works/geography-thumbnails/full/15-geography-facts.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-26.webp` | `public/media/works/geography-thumbnails/full/alaska.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-27.webp` | `public/media/works/geography-thumbnails/full/michigan.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-28.webp` | `public/media/works/geography-thumbnails/full/transylvania.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-29.webp` | `public/media/works/geography-thumbnails/full/virginia.webp` |
| `public/geographyThumbnails/full/geography-thumbnail-30.webp` | `public/media/works/geography-thumbnails/full/nebraska-is-insane.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-01.webp` | `public/media/works/geography-thumbnails/preview/aral-sea.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-02.webp` | `public/media/works/geography-thumbnails/preview/chinas-big-gamble.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-03.webp` | `public/media/works/geography-thumbnails/preview/did-hungary-really-change.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-04.webp` | `public/media/works/geography-thumbnails/preview/indiana-is-insane.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-05.webp` | `public/media/works/geography-thumbnails/preview/argentina-is-extreme.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-06.webp` | `public/media/works/geography-thumbnails/preview/north-korea-red-map.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-07.webp` | `public/media/works/geography-thumbnails/preview/north-korea-orange-map.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-08.webp` | `public/media/works/geography-thumbnails/preview/italys-unesco-sites.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-09.webp` | `public/media/works/geography-thumbnails/preview/france.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-10.webp` | `public/media/works/geography-thumbnails/preview/egypt-97-empty.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-11.webp` | `public/media/works/geography-thumbnails/preview/the-first-world-war.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-12.webp` | `public/media/works/geography-thumbnails/preview/second-world-war.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-13.webp` | `public/media/works/geography-thumbnails/preview/lake-victoria.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-14.webp` | `public/media/works/geography-thumbnails/preview/iran-orange-map.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-15.webp` | `public/media/works/geography-thumbnails/preview/iran-green-map.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-16.webp` | `public/media/works/geography-thumbnails/preview/america.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-17.webp` | `public/media/works/geography-thumbnails/preview/japan.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-18.webp` | `public/media/works/geography-thumbnails/preview/five-regions-of-asia.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-19.webp` | `public/media/works/geography-thumbnails/preview/uruguay.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-20.webp` | `public/media/works/geography-thumbnails/preview/gaza-strip.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-21.webp` | `public/media/works/geography-thumbnails/preview/28-geography-facts.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-22.webp` | `public/media/works/geography-thumbnails/preview/tennessee.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-23.webp` | `public/media/works/geography-thumbnails/preview/transnistria.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-24.webp` | `public/media/works/geography-thumbnails/preview/canada.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-25.webp` | `public/media/works/geography-thumbnails/preview/15-geography-facts.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-26.webp` | `public/media/works/geography-thumbnails/preview/alaska.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-27.webp` | `public/media/works/geography-thumbnails/preview/michigan.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-28.webp` | `public/media/works/geography-thumbnails/preview/transylvania.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-29.webp` | `public/media/works/geography-thumbnails/preview/virginia.webp` |
| `public/geographyThumbnails/preview/geography-thumbnail-30.webp` | `public/media/works/geography-thumbnails/preview/nebraska-is-insane.webp` |
| `public/longVideos/gabriel-border.jpg` | `public/media/works/long-form/africa-europe-border.jpg` |
| `public/longVideos/glore-water-shortage.jpg` | `public/media/works/long-form/us-water-shortage.jpg` |
| `public/ownerImages/ishanImage.jpg` | `public/media/team/ishan.jpg` |
| `public/ownerImages/javedImage.jpg` | `public/media/team/javed.jpg` |
| `public/realEstateVideos/3d-terrain-location.jpg` | `public/media/works/real-estate/3d-terrain-location.jpg` |
| `public/realEstateVideos/aerial-land-boundaries.jpg` | `public/media/works/real-estate/aerial-land-boundaries.jpg` |
| `public/realEstateVideos/google-earth-property.jpg` | `public/media/works/real-estate/google-earth-property.jpg` |
| `public/realEstateVideos/hawaii-luxury-mansion.jpg` | `public/media/works/real-estate/hawaii-luxury-mansion.jpg` |
| `public/realEstateVideos/land-parcel-visualization.jpg` | `public/media/works/real-estate/land-parcel-visualization.jpg` |
| `public/realEstateVideos/property-neighborhood-mapping.jpg` | `public/media/works/real-estate/property-neighborhood-mapping.jpg` |
| `public/realEstateVideos/real-estate-showreel.jpg` | `public/media/works/real-estate/real-estate-showreel.jpg` |
| `public/shortVideos/full/Border France NL.mp4` | `public/media/works/shorts/full/france-netherlands-border.mp4` |
| `public/shortVideos/full/Country Closest to Space.mp4` | `public/media/works/shorts/full/country-closest-to-space.mp4` |
| `public/shortVideos/full/Darein Gap.mp4` | `public/media/works/shorts/full/darien-gap.mp4` |
| `public/shortVideos/full/Netheralnd and holland.mp4` | `public/media/works/shorts/full/netherlands-holland.mp4` |
| `public/shortVideos/full/Re di jinareiro main.mp4` | `public/media/works/shorts/full/rio-de-janeiro.mp4` |
| `public/shortVideos/full/Spain Border.mp4` | `public/media/works/shorts/full/spain-border.mp4` |
| `public/shortVideos/full/Surprising Geography Facts 1.mp4` | `public/media/works/shorts/full/surprising-geography-facts.mp4` |
| `public/shortVideos/full/Top Quest What country gave.mp4` | `public/media/works/shorts/full/what-country-gave.mp4` |
| `public/shortVideos/full/Two Congo.mp4` | `public/media/works/shorts/full/two-congos.mp4` |
| `public/shortVideos/full/UK break up.mp4` | `public/media/works/shorts/full/uk-break-up.mp4` |
| `public/shortVideos/full/difference between America.mp4` | `public/media/works/shorts/full/america.mp4` |
| `public/shortVideos/full/tiny rock Hasnain.mp4` | `public/media/works/shorts/full/tiny-rock.mp4` |
| `public/shortVideos/previews/america.mp4` | `public/media/works/shorts/previews/america.mp4` |
| `public/shortVideos/previews/country-closest-to-space.mp4` | `public/media/works/shorts/previews/country-closest-to-space.mp4` |
| `public/shortVideos/previews/darien-gap.mp4` | `public/media/works/shorts/previews/darien-gap.mp4` |
| `public/shortVideos/previews/france-netherlands-border.mp4` | `public/media/works/shorts/previews/france-netherlands-border.mp4` |
| `public/shortVideos/previews/netherlands-holland.mp4` | `public/media/works/shorts/previews/netherlands-holland.mp4` |
| `public/shortVideos/previews/rio-de-janeiro.mp4` | `public/media/works/shorts/previews/rio-de-janeiro.mp4` |
| `public/shortVideos/previews/spain-border.mp4` | `public/media/works/shorts/previews/spain-border.mp4` |
| `public/shortVideos/previews/surprising-geography-facts.mp4` | `public/media/works/shorts/previews/surprising-geography-facts.mp4` |
| `public/shortVideos/previews/tiny-rock.mp4` | `public/media/works/shorts/previews/tiny-rock.mp4` |
| `public/shortVideos/previews/two-congos.mp4` | `public/media/works/shorts/previews/two-congos.mp4` |
| `public/shortVideos/previews/uk-break-up.mp4` | `public/media/works/shorts/previews/uk-break-up.mp4` |
| `public/shortVideos/previews/what-country-gave.mp4` | `public/media/works/shorts/previews/what-country-gave.mp4` |
| `public/videoEditingService/atlanta-marathon-poster.jpg` | `public/media/selected-works/atlanta-marathon-poster.jpg` |
| `public/videoEditingService/atlanta-marathon-preview.mp4` | `public/media/selected-works/atlanta-marathon-preview.mp4` |
| `public/videoEditingService/congo-documentary-poster.jpg` | `public/media/selected-works/congo-documentary-poster.jpg` |
| `public/videoEditingService/congo-documentary-preview.mp4` | `public/media/selected-works/congo-documentary-preview.mp4` |
| `public/videoEditingService/fansy-map-animation-poster.jpg` | `public/media/selected-works/fancy-map-animation-poster.jpg` |
| `public/videoEditingService/fansy-map-animation-preview.mp4` | `public/media/selected-works/fancy-map-animation-preview.mp4` |
| `public/videoEditingService/hawaii-luxury-mansion-preview.mp4` | `public/media/selected-works/hawaii-luxury-mansion-preview.mp4` |
| `public/videoEditingService/map-animation-preview.mp4` | `public/media/selected-works/map-animation-preview.mp4` |

## Retired unused assets

- `public/Arrow.png`
- `public/CN LOGO.png`
- `public/CnLogo.png`
- `public/CnLogo2.png`
- `public/ajeet.png`
- `public/avatar.png`
- `public/background.jpeg`
- `public/backgroundajeet.png`
- `public/cn logo 2.png`
- `public/cn logo.png`
- `public/file.svg`
- `public/footer-bg-color.png`
- `public/globe.svg`
- `public/icon copy.png`
- `public/icon.png`
- `public/javd.png`
- `public/javed bg.jpg`
- `public/javed1.png`
- `public/logo.png`
- `public/longVideos/operation-sindoor.jpg`
- `public/mapImages/1.jpg`
- `public/mapImages/1.png`
- `public/mapImages/10.jpg`
- `public/mapImages/11.jpg`
- `public/mapImages/12.jpg`
- `public/mapImages/13.jpg`
- `public/mapImages/13.png`
- `public/mapImages/14.jpg`
- `public/mapImages/15.jpg`
- `public/mapImages/16.jpg`
- `public/mapImages/17.jpg`
- `public/mapImages/18.jpg`
- `public/mapImages/2.jpg`
- `public/mapImages/2.png`
- `public/mapImages/3.jpg`
- `public/mapImages/4.jpg`
- `public/mapImages/5.jpg`
- `public/mapImages/6.jpg`
- `public/mapImages/7.jpg`
- `public/mapImages/8.jpg`
- `public/mapImages/9.jpg`
- `public/nameLogo.png`
- `public/next.svg`
- `public/project image.png`
- `public/projectImage/all thumbnail photo.jpg`
- `public/projectImage/beats.png`
- `public/projectImage/beatsFull.png`
- `public/projectImage/littleDiet.png`
- `public/projectImage/littledietFull.png`
- `public/projectImage/medium.png`
- `public/projectImage/paytm.png`
- `public/projectImage/pwskills.png`
- `public/projectImage/pwskillsFull.png`
- `public/projectImage/queueDesign.png`
- `public/skills1.png`
- `public/thumbnailImages/thumbnail1.png`
- `public/thumbnailImages/thumbnail2.png`
- `public/thumbnailImages/thumbnail3.png`
- `public/videoEditingService/PdfCard.mp4`
- `public/videoEditingService/for video editing service low one.mp4`
- `public/videoEditingService/project1.mp4`
- `public/videoEditingService/project2.mp4`
- `public/videoEditingService/project3.mp4`
- `public/window.svg`

## Retired unimported components

- `components/benefitsSection.tsx`
- `components/callToAction.tsx`
- `components/cursorGradient.tsx`
- `components/processSection.tsx`
- `components/projectCard.tsx`
- `components/projectsSection.tsx`
- `components/serviceSection.tsx`
- `components/skillsSection.tsx`
- `components/works/ImageGallery.tsx`

## Validation scope

All active local asset references and matched preview/full pairs were checked against the proposed tree. Gallery order, copy, external video URLs, media playback code, CSS declarations and animation values were intentionally left unchanged. Production and preview checks must pass before publishing the cleanup.
