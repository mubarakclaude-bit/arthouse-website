# Arthouse website

- See it on this computer: `npm run dev`
- Build it: `npm run build` (result is in `dist/`, plain files that any host can serve)
- Check titles, links and SEO tags: `npm run check` after a build

## Where to change things
- Phone, address, hours, web address: `src/data/site.ts`
- Text of every curtain and blind page, photo captions: `src/data/services.ts`
- Photos: `src/assets/work/`
- The hours of the day on the home page and the colours offered: `src/data/story.ts`

## The 3D room
- `src/middleware.ts` joins the last two words of each text so one word is never left alone on a line.
- `src/scene/room.ts` builds the room, light, curtains and blinds in code. `frame.ts` places the camera, `home.ts` runs the home page, `solo.ts` the service pages, `view.ts` loads it.
- It loads after the page is readable. Without 3D support, or with data saver on, visitors get the still pictures in `public/room/` instead.
- If the room changes, take those pictures again: rename `src/pages/_lab.astro` to `lab.astro`, open `/lab/` with `npm run dev`, and run `shoot()` in the console with a small receiver on port 4392 that saves each posted file. Run it twice: once in a window wider than 860px (makes the `-wide` pictures) and once at phone width (makes the `-tall` ones). Then rename it back.

## Going live
Set `DOMAIN` in `src/data/site.ts`. Until then every page has a "noindex" tag so Google does not list a test copy.

## Search words

- `src/data/topics.ts` holds the price, stitching and guide pages. No rupee amounts are published until the shop confirms them.
- Do not add a page for every area of the city with the same text: Google treats that as spam. Add an area only with real photos or facts from a job there.
