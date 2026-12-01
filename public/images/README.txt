MAJLIS MANDI WEBSITE
IMAGE ASSETS AND PROJECT GUIDE
================================

This file documents the image files used by the Majlis Mandi website, how to
replace them safely, and how to run and build the project.

The website is a React application built with Vite. Its images are served from
the public/images folder and loaded by exact filename. Keep the filenames and
extensions unchanged when replacing an image unless you also update the
corresponding source reference.


CONTENTS
--------
1. Project overview
2. Project files
3. Image asset catalog
4. Image preparation and replacement
5. Missing-image behavior
6. Development and production commands
7. Troubleshooting


1. PROJECT OVERVIEW
-------------------

Majlis Mandi is a responsive restaurant website with Home, About, Services,
Menu, and Contact pages. The home page includes:

  - An animated, scroll-controlled food hero
  - About content and restaurant interior photos
  - Signature dishes with thumbnails and pointer-following previews
  - A tabbed menu
  - Team profiles and customer testimonials
  - Contact details, map, and footer

Main technologies:

  - React 18
  - Vite 5
  - GSAP and ScrollTrigger for the hero animation
  - CSS in src/site.css for layout, typography, and responsive styling


2. PROJECT FILES
----------------

Run commands from the project root (the folder containing package.json).

  package.json
    Project dependencies and npm commands.

  index.html
    HTML entry point and page metadata.

  src/main.jsx
    React application entry point.

  src/App.jsx
    Page selection and home page composition.

  src/components/Hero.jsx
    Animated hero and rotating food presentation.

  src/components/Pages.jsx
    Standalone About, Services, Menu, and Contact page content.

  src/components/Sections.jsx
    About, dishes, menu, team, reviews, contact, and footer.

  src/components/ImgLayer.jsx
    Hero image loader and labeled fallbacks for missing hero layers.

  src/components/Photo.jsx
    Image helper used by team photos.

  src/data.js
    Hero image filenames, hero slide content, and image URL helper.

  src/site.css
    Site styles and responsive layouts.

  src/pages.css
    Standalone page layouts and responsive styles.

  public/images/
    Website photos, logos, and food images. Replace these files to update
    imagery without editing the React components. Original PNG files are kept
    as editing masters; the app serves smaller WebP delivery copies where noted.

  public/favicon.png
    Site favicon. It is stored separately from this images folder.

  dist/
    Generated production output. Do not edit generated files by hand.


3. IMAGE ASSET CATALOG
----------------------

The WebP filenames below are used by the application where available. The hero
platter and background remain PNG and JPEG. Matching PNG files for WebP assets
are kept as original editing masters; update both versions when replacing one.

HERO PLATTER

  hero-platter.png
    Used on the rotating hero stage as the large platter surface. Use a
    top-down platter image. A square PNG with transparency around the platter
    works best.

  dish-1.webp
    Used as the fixed platter image in the hero and as the first Signature
    Dishes thumbnail and hover preview. The source master is dish-1.png.

HERO FOOD CUTOUTS

  food2.webp
  food3.webp
  food4.webp
    Individual food images positioned around the rotating hero platter.
    These are WebP copies of food2.png, food3.png, and food4.png; they are
    repeated across the hero slides.

  food1.png
    This file is present in the folder but is not currently included in the
    active hero rotation. The active filenames are listed in src/data.js.

HERO BACKGROUND

  background.jpg
    Optional photograph or texture behind the hero. A wide landscape image is
    recommended. If the file is absent, the CSS background remains visible.

ABOUT SECTION

  about-1.webp
  about-2.webp
    Restaurant interior photos used in the About section's overlapping,
    arch-shaped image layout. Landscape images with the main subject centered
    are recommended because the layout crops their edges. The PNG files are
    the source masters.

SIGNATURE DISHES

  dish-1.webp
  dish-2.webp
  dish-3.webp
  dish-4.webp
    Thumbnails and pointer-following previews for the four Signature Dishes.
    The page uses landscape crops. Matching PNG files are the source masters;
    dish-1.webp is also used in the hero.

TEAM AND TESTIMONIALS

  chef-1.webp
  chef-2.webp
  chef-3.webp
    Portraits for the team section. The same images are reused as testimonial
    avatars. Portrait-oriented photos with the face near the center work best.
    Matching PNG files are the source masters.

LOGO

  majlis-mandi-logo.webp
    Logo displayed in the page loader, navigation, and footer. A transparent
    PNG source master is majlis-mandi-logo.png.

OTHER FILES CURRENTLY PRESENT

  ornate-chicken-mandi.png
  mandi-platter-cutout.png
  chicken-mandi-cutout.png

These files are retained in the folder but are not currently referenced by the
website. They can be kept for future use.

The application does not currently request files named logo.png, guest-1.jpg,
or guest-2.jpg. The current logo and testimonial photos use the filenames
listed above.


4. IMAGE PREPARATION AND REPLACEMENT
------------------------------------

To replace a photo:

  1. Replace the PNG source master with an image that suits the usage and crop
     described in Section 3.
  2. Export a matching WebP delivery copy with the same base filename.
  3. Keep both files in this folder, then reload the website and check desktop
     and mobile layouts.

Recommendations:

  - Use PNG with transparency for source hero food cutouts and the hero platter.
  - Use WebP delivery copies for images listed in the catalog; retain matching
    PNG source masters for future edits.
  - Keep portrait images portrait-oriented and landscape images landscape-
    oriented; CSS may crop images to fit their display area.
  - Use clear, well-lit, appropriately licensed images.
  - Export WebP copies at a quality setting that keeps food details clear.
  - Use lowercase filenames and preserve the hyphens and numeric suffixes.
  - Do not put replacement images in src/ or dist/. The source asset folder is
    public/images/.

If an image's base filename must change, update its reference:

  - Hero platter, food, and background names: src/data.js
  - WebP about photos, dish thumbnails, team/review photos, and logo:
    src/components/Sections.jsx and src/components/Hero.jsx

The URL helper in src/data.js uses Vite's BASE_URL so images can load from the
configured site base path. Keep application images under public/images/.


5. MISSING-IMAGE BEHAVIOR
-------------------------

  - Missing hero platter and food cutout images show labeled placeholders.
  - A missing hero background image is omitted; the CSS background remains.
  - Missing team photos are hidden by the Photo component, but testimonial
    avatars use regular image elements and may show as broken images.
  - About and Signature Dishes images should be present; they do not have the
    same labeled hero placeholders.

For best results, keep every filename listed in Section 3 available.


6. DEVELOPMENT AND PRODUCTION COMMANDS
--------------------------------------

Install dependencies from the project root:

  npm install

Start the local development server:

  npm run dev

Create an optimized production build:

  npm run build

Preview the production build locally:

  npm run preview

Vite copies public/ into dist/ during the build. The README and images in this
folder are therefore copied to dist/images/. Make image changes in public/,
then run the build again; do not make manual changes inside dist/.


7. TROUBLESHOOTING
------------------

Image appears broken:

  - Confirm the file is inside public/images/.
  - Compare its name and extension with Section 3, including capitalization.
  - Check the browser console and network panel for a 404 response.
  - Restart or reload the development server after adding new files.

Image is cropped unexpectedly:

  - The About arch photos and dish thumbnails use fixed display shapes.
  - Choose an image with extra space around the subject, or adjust the image's
    crop before replacing it.

Changes do not appear in production:

  - Replace the source file under public/images/.
  - Run npm run build from the project root.
  - Deploy the regenerated dist/ output.

End of README.
