// Category fallbacks. Imported (not string paths) so Vite hashes and bundles
// them — this keeps them working in both `vite dev` and the production build.
import easternSweets from "./assets/eastern-sweets.png"
import goulash from "./assets/goulash.png"
import basbousaKaak from "./assets/basbousa-kaak.png"
import bakedGoods from "./assets/baked-goods.svg"
import biscuits from "./assets/biscuits.svg"
import savoryPastries from "./assets/savory-pastries.svg"

const categoryImages = {
    "Eastern Sweets": easternSweets,
    "Goulash (Filo Pastries)": goulash,
    "Basbousa & Ka'ak": basbousaKaak,
    "Traditional Baked Goods": bakedGoods,
    "Biscuits & Western Sweets": biscuits,
    "Savory Pastries": savoryPastries
}

// Turn an item name into its expected upload filename, e.g.
// "Zalabia" -> "zalabia", "Plain Ka'ak" -> "plain-ka-ak".
function getMenuItemSlug(menuItem) {
    return menuItem.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
}

// The category image shown until a per-item photo is uploaded (and the
// fallback if a per-item photo fails to load).
function getCategoryImage(menuItem) {
    return categoryImages[menuItem.category]
}

// Per-item photo. Drop a file at public/menu/<slug>.jpg and it shows up
// automatically; until then the <img> error handler swaps in the category image.
function getMenuItemImage(menuItem) {
    return `/menu/${getMenuItemSlug(menuItem)}.jpg`
}

export { getMenuItemImage, getCategoryImage, getMenuItemSlug }
