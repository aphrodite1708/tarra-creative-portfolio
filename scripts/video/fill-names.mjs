// Fills driveFileName in the manifest from an rclone listing of your Drive folder.
//   rclone lsjson gdrive:"Your Videos Folder" -R --files-only > drive-listing.json
//   node scripts/video/fill-names.mjs drive-listing.json
// Matches on the Drive file ID (rclone's "ID" field). Only fills empty names unless --overwrite.
import fs from 'node:fs'
const [, , listing, flag] = process.argv
if (!listing) { console.error('usage: node scripts/video/fill-names.mjs drive-listing.json [--overwrite]'); process.exit(2) }
const files = JSON.parse(fs.readFileSync(listing, 'utf8'))
const byId = new Map(files.filter(f => f.ID).map(f => [f.ID, f.Name]))
const path = 'src/data/videoManifest.json'
const rows = JSON.parse(fs.readFileSync(path, 'utf8'))
let filled = 0, missing = []
for (const r of rows) {
  const name = byId.get(r.driveId)
  if (!name) { missing.push(r.driveId); continue }
  if (!r.driveFileName || flag === '--overwrite') { if (r.driveFileName !== name) filled++; r.driveFileName = name }
}
fs.writeFileSync(path, JSON.stringify(rows, null, 1) + '\n')
console.log(`filled ${filled}; ${missing.length} manifest videos not found in the listing`)
