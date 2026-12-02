# Moving UGC videos from Google Drive to Cloudflare R2

The site is already wired for this. Nothing changes for visitors until you finish the steps below, and
nothing breaks halfway: a video plays from R2 only when it is marked uploaded AND the file actually plays;
otherwise the Google Drive player is used automatically.

Rule: every R2 file has EXACTLY the same name as in Google Drive (including `.mp4`). Poster images (optional)
use the same name with `.jpg`, e.g. `Wardah Skin Update UGC 1.mp4` + `Wardah Skin Update UGC 1.jpg`.

## Manual steps (you do these)
1. **Create the bucket.** Cloudflare dashboard > R2 > Create bucket (e.g. `tarra-media`). Turn on public access
   with a custom domain such as `media.tarraananda.com` (Settings > Custom Domains).
2. **CORS.** Bucket > Settings > CORS policy: allow origin `https://creative.tarraananda.com`, method `GET, HEAD`,
   header `Range`, expose `Content-Length, Content-Range, Accept-Ranges`.
3. **Get the file names.** Install rclone, connect your Drive (`rclone config`), then:
   `rclone lsjson "gdrive:Your Videos Folder" -R --files-only > drive-listing.json`
   `node scripts/video/fill-names.mjs drive-listing.json`
   (fills the `driveFileName` of every video by Drive file ID; the script prints how many it could not match).
4. **Copy the videos.** With rclone configured for both: `rclone copy "gdrive:Your Videos Folder" r2:tarra-media --include "*.mp4" -P`
   Keep the names unchanged.
5. **Check.** `R2_BASE_URL=https://media.tarraananda.com node scripts/video/check-r2.mjs` lists missing files,
   wrong content types, and Range support. Add `--mark-uploaded` to flip every passing video to `uploaded`
   (you can run it after each batch).
6. **Switch on.** In Vercel project settings add env var `VITE_R2_BASE_URL=https://media.tarraananda.com`, redeploy.
   Leaving it unset keeps everything on Drive.
7. **Final step (later).** When `check-r2.mjs` reports all videos ok, tell me and I remove the Drive player
   in a separate, last branch (`feat/drive-video-retire`).

Optional: posters. `ffmpeg -i in.mp4 -frames:v 1 -vf scale=400:-1 "in.jpg"` for each video, upload next to it.
Cards fall back to the Drive thumbnail until a poster exists.

Files: `src/data/videoHosting.ts` (resolver), `src/data/videoManifest.json` (one row per video: driveId, name, status),
`scripts/video/make-manifest.mjs` (regenerate rows after adding videos), `fill-names.mjs`, `check-r2.mjs`.
