// Live screenshot of a deployed site, generated on the fly (no API key needed).
// For maximum reliability you can later save your own PNGs in /public/projects
// and set `image` in src/data/projects.js — that always wins over this.
export const screenshotUrl = (url) =>
  `https://image.thum.io/get/width/1200/crop/750/noanimate/${url}`;
