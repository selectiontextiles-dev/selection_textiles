# Selection Textiles interactive menswear hero

The homepage in `app/page.tsx` mounts a single Three.js character above the showroom milestones. The light layout, upright Manrope, navigation, enquiry links and remaining homepage sections are preserved.

## Model and movement

- `components/home/atelier/Hero.tsx` renders the initial WebP and collection link immediately. It imports the renderer on intersection when motion, hardware, WebGL 2 and connection settings permit.
- `public/atelier/man/base.glb` contains the chest, neck and head pivots, crown, hair, face and two eye pivots with individual irises and sclerae. Blink and Smile are facial morph targets. The upper-body model uses front-projected baked textures on shaped geometry, designed for the small head and shoulder turns in the hero. The camera is fixed. The model does not have a walk cycle or a complete reverse view.
- `public/atelier/man/<slug>.glb` contains one shaped garment and arm mesh. Each shares the chest pivot and has a Lapel morph. A gold seam moves across the two garments during a 570 ms switch. The base stays mounted. The GLBs use Meshopt compression and embedded KTX2 textures.
- `components/home/atelier/studio.ts` moves the eyes ahead of the neck and head, adds breathing, random blinks and a slight smile, and eases joints to rest on exit. It caps rendering at 60 FPS on desktop and 30 on coarse pointers, adapts resolution, pauses offscreen, and disposes of resources on unmount. The geometry uses a 670 by 860 orthographic frame.
- Small movements adjust gaze. A sweep of 80–165 CSS pixels triggers a preview after 90 ms. The copy area is reserved for navigation. The 680 ms pause between automatic changes leaves time for the garment transition. Click, tap, horizontal swipes and arrow keys provide manual control.
- Each style has a matching WebP rendered from the model. Reduced motion, data saver, unsupported WebGL, limited hardware or a failed GLB request use the poster. Manual selection and navigation work without the renderer. Version checks discard superseded loads.

## Collections and source material

`components/home/atelier/looks.ts` maps ten existing collection records. Fabrics opens `/fabrics`, Corporate Uniforms opens `/corporate`, and the other eight styles open `/collections/<slug>`. There is no photo gallery or secondary fabric panel.

The [artwork prompts](atelier-artwork.md) document the original character textures. Runtime assets live in `public/atelier/man/`. The local, git-ignored `build/atelier-source/` folder contains the source atlases and offline geometry and poster scripts. Back up this folder separately for future re-authoring. No offline build tools are needed to serve the checked-in assets.

## Verification

The production build reports 15.9 kB for the homepage route and 124 kB of first-load JavaScript. These figures exclude the dynamically imported renderer and media. The first WebP is 60,628 bytes. The base and initial suit total 1,109,036 bytes. The initial scene has 33,076 triangles. The maximum across two overlapping outfits is 42,200.

Headless Edge on the development computer rendered 60 FPS during a short desktop sample. This is a local measurement. Mobile checks used browser emulation. Tested the ten outfits, rapid changes, small movements, sweeps, keyboard, touch, shopping navigation, pause and resume, failed and delayed asset requests, save data, unavailable WebGL and reduced motion. No physical handset benchmarks were taken.
