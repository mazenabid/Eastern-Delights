// Copies staged photos from images/ into public/menu/<slug>.jpg so every menu
// item gets its picture. Filenames are matched loosely (punctuation ignored),
// so "ka'ak-with-dates.jpg" lines up with the item "Ka'ak with Dates".
// Re-run after dropping new photos into images/:  node link-images.mjs
import { readdirSync, copyFileSync, mkdirSync } from "node:fs"
import { join, extname, basename } from "node:path"
import { menuArray } from "./data.js"

const SRC = "images"
const DEST = "public/menu"

const slug = (name) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

// Strip everything but letters/numbers so punctuation differences don't matter.
const loose = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "")

mkdirSync(DEST, { recursive: true })

const sources = new Map()
for (const file of readdirSync(SRC)) {
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(extname(file).toLowerCase())) continue
    sources.set(loose(basename(file, extname(file))), join(SRC, file))
}

const used = new Set()
const unmatched = []
for (const item of menuArray) {
    const src = sources.get(loose(item.name))
    if (!src) { unmatched.push(item.name); continue }
    copyFileSync(src, join(DEST, `${slug(item.name)}.jpg`))
    used.add(src)
}

console.log(`Linked ${used.size}/${menuArray.length} item photos -> ${DEST}`)
if (unmatched.length) console.log("No photo found for:", unmatched.join(", "))
const leftovers = [...sources.values()].filter((s) => !used.has(s)).map((f) => basename(f))
if (leftovers.length) console.log("Unused files (not item photos):", leftovers.join(", "))
