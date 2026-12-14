# aknox.studio

An animated one-page portfolio for colour, identity and motion.

**Live:** https://itsharmankit.github.io/Studio/

The projects shown are concept work with stock footage from Mixkit and Pexels.

## Features

- Three views: **Reel**, **Deck** and **Grid**
- Filters for Projects, Sketches and Info
- Project pages with their own links, Previous and Next, and working Back button
- Video on hover (or on the front card on touch screens), with a Pause motion button
- Keyboard: arrow keys, Page Up / Page Down, Home and End
- Layouts for desktop, phone and landscape phone; respects reduced motion

## Run it

No build step. Serve the folder with any static server:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. GSAP, anime.js and the Bricolage Grotesque font load from CDNs, so you need to be online.

## Add your own work

Edit the `WORK` list at the top of `main.js`:

```js
{ type: "case", title: "Name", img: "poster.jpg", video: "clip.mp4",
  meta: "Colour grade · 2026", color: "#ff4a1c", text: "One line about it." }
```

`type` is `case` (opens a page), `shot` or `info` (flips). `img` and `video` are optional.

## Files

| File | What it does |
|---|---|
| `index.html` | Page structure |
| `style.css` | Layout and look |
| `main.js` | Cards, views, filters, project pages |
| `pose.js` | Where each card sits in Reel and Deck |
| `fx.js` | Counter and card tilt effects (anime.js) |
| `check.js` | Test for `pose.js`: run `node check.js` |
