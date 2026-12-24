# Video.js 10: replacing the media while `useCreateTextTrack` changes blanks the page

A Vite and React app with `@videojs/react` 10.10.0. The player stays mounted, and `<HlsVideo key={title}>` is replaced when the title changes, as in the [Vidstack migration guide](https://videojs.org/docs/framework/react/guides/migrate-from-vidstack). A mounted component adds the chapters of the current title with `useCreateTextTrack`.

```sh
npm install
npm run dev
```

1. Open the page.
2. Press **Next video**.

**Expected:** the second video, with its own chapters.

**Actual:** React removes the whole page after an uncaught error:

```
TypeError: Cannot read properties of undefined (reading 'length')
    at sync (@videojs/core/dist/dev/dom/store/features/text-track.js)
```

The video does not have to load or play for this to happen. The code is in [`src/main.tsx`](src/main.tsx).
