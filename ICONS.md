# Icons

The icons are drawn in `src/components/Icon.astro`.

**Origin:** no icon style was named. Taken from the site: Schibsted Grotesk semibold labels, fully rounded pill buttons, flat dark surfaces.

**Rules** (24 unit canvas): straight-on view, one tone (`currentColor`), solid filled body shapes, line work only for the globe at 1.3, gap of about 1.3 between parts, round heads, base corners of radius 0.75, no text.

**Modifiers:** the globe (radius 5.25, center 16.75, 16.5) sits bottom right, with its gap cut out of the base shape.

**Sizes:** `online` is shown at 24px beside 16px text, `play` and `details` at 24px beside 18px button labels (`play` at 26px beside 20px on the detail page), `details` also alone in a 56px round button on phones; gaps checked at 24px.

**Decisions**
- `online` (person plus globe) marks games that can be played online. Same-screen games for several people don't get it.
- A two-person `multiplayer` icon was tried and dropped, because it also covered games played together on one screen.
- `details` (solid disc with an i cut out, disc radius 10) opens a game's detail page. With the label "Detalhes" on desktop, alone on phones and narrow windows. It is the one exception to "no text", because the i is the sign people already know for details.
- `play` (solid triangle, corners rounded by about 2) goes on every Jogar button, always with the label.
