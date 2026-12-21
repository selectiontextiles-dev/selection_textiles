# Selection Textiles menswear lookbook

## Architecture and plan

The working tree started with existing local edits. Next.js 14.2.35 App Router and React 18 render the homepage in app/page.tsx. Tailwind and upright Manrope supply the visual system. The fixed header, forced light theme and Lenis provider live in the root layout. Framer Motion and Three.js, Fiber and Drei were already installed. The project has no dedicated account, checkout, cart or API route in app. Enquiries, product links and contact forms remain in their existing components.

1. Benchmark the production build and inspect lib/data/collections.ts and app/collections/[slug]/page.tsx.
2. Prototype a stylized adult male with molded hair and beard, brown eyes, a forest double-breasted suit and brass buttons. Use ivory, pale sage and forest green. The revised menswear brief supersedes the original saree concept.
3. Insert components/home/atelier/Hero.tsx and place the two showroom milestones directly below it. The curved slideshow is no longer mounted. Preserve the subsequent heritage, mills, offerings, studio, reviews, clients and showroom sections.
4. Share the light visual system through styles/globals.css, the header, PageHero, Section and Button. Keep native wheel scrolling and Lenis route resets.
5. Test responsive previews and navigation. Enable the optional renderer only after supplying and validating the production files.

## Routes and previews

components/home/atelier/looks.ts projects the existing collection records into small props. It supplies the display name, description, image alignment, garment response and destination. Each slug has a WebP poster in public/atelier. The default is suits-blazers. The other collection detail routes use sherwanis, shirts-trousers, modi-coats-jackets, waistcoats, ethnics, polo-t-shirts and sports-wear under /collections/. Fabrics goes to /fabrics and corporate-uniforms to /corporate. The existing /, /about, /collections, /contact, /heritage, /products, /products/[slug], /showroom and /tailoring routes remain intact.

The generated posters illustrate styling and are separate from catalogue photography. Only the first poster is requested initially. The full suit illustration is 1122 × 1402. The other nine assets are individually rendered, transparent 954 × 1080 garment layers with the unused head area cropped away. Portrait.tsx clips the face from the suit illustration, keeps it mounted across the ten outfits and draws the moving irises and lids in SVG. The body layers include hands, collars and props. Their poses vary slightly. Align new artwork at the collar and wrists before adding it.

Deliberate pointer movement across the model advances through the ten outfits. Small movements only change the gaze. A 90 ms delay and a 420 ms pause following each change keep the transitions separate. The copy and collection link are excluded. The eyes, head and shoulders use separate damped springs that stop at rest and offscreen. Left and right arrow keys move through the outfits when the hero has focus. Tap or click for the next outfit, or swipe horizontally in either direction. Reduced motion disables automatic changes and animations. Only the active garment must decode before its title and link change.

## Outstanding 3D production files

No rigged model was present. The active experience uses layered illustrations with cursor tracking. The dynamic Three.js module in studio.ts is dormant until ATELIER_MODELS=1 at build time.

- Supply public/atelier/base.glb with separate body, hair, eyes and accessory meshes. Use a shared skeleton with Chest, Neck, Head, Eye_L, Eye_R and optional Lapel. Use identity local rotations at rest and a Face mesh with Blink and Smile morph targets.
- Supply one matching public/atelier/<slug>.glb for each of the ten entries, including fabrics and corporate-uniforms. Match bone names, hierarchy, bind matrices and scale. Skin the lapels to the shared rig.
- Frame from hip to hair, Y up, facing +Z, centered between y=-1 and 1 with width up to 1.5 units. Bake soft studio light and ambient shading into unlit materials. Embed KTX2 textures and use Meshopt geometry compression. Basis transcoder files come from the installed Three.js distribution.
- Budget base plus one outfit under 2 MB and 45,000 triangles. Regenerate matching posters from the final rig. Verify facial animation, seams, lighting, stale downloads, fallback after failed requests, offscreen cleanup and GPU allocation over repeated switches. Measure 60 FPS desktop and 30 FPS mobile on real devices before activation.

## Verification

Next production build baseline was 160 kB route size and 267 kB first-load JS. The centred interactive portrait build measured 17.6 kB and 125 kB respectively. The initial WebP is 131,188 bytes. These build estimates exclude media. No runtime 3D or GPU memory figures are available.

Headless Edge tested 1440×900, 1200×800, 768×1024, 390×844 and 320×640 with dark system preference. Checked the initial resource list, rapid hover, focus, reduced motion, scroll and Fabrics navigation. Checked HTTP status for all ten destinations and the other main navigation pages. Test repeated sweeps, small pointer movements, keyboard input and touch gestures. A blocked image kept the previous look visible, and a delayed image could not override a later choice. Touch navigation to Fabrics also passed. No forms were submitted.
