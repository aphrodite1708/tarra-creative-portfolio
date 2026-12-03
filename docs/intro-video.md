# Intro video popup

Shows once, on a visitor's first visit, titled "Hi! Please watch this…". Closing it or finishing the video means it
never shows again in that browser. It does nothing until you give it a video.

Set these in Vercel (Project > Settings > Environment Variables), then redeploy:
- `VITE_INTRO_VIDEO_URL`   required, e.g. `https://media.tarraananda.com/intro.mp4` (upload it to R2 like the other videos)
- `VITE_INTRO_POSTER_URL`  optional poster image
- `VITE_INTRO_CAPTIONS_URL` optional English captions file (.vtt)

Leave `VITE_INTRO_VIDEO_URL` empty and nothing appears. If the file cannot be played the popup skips itself.
To see it again while testing, clear the `tarra-intro-seen` key in the browser's local storage.
