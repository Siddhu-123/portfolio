// The one link from this site to the photo site. That site is built from ~/dev/sid_photos into public/photos (`pnpm build:portfolio` there).
const photosBase = `${import.meta.env.BASE_URL}photos/`

// Vite's dev server does not resolve folder indexes inside public/, GitHub Pages does.
export const photosUrl = import.meta.env.DEV ? `${photosBase}index.html` : photosBase
