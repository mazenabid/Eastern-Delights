import { menuArray } from './data.js'
import { getMenuItemImage, getCategoryImage } from './menu-media.js'

const itemDetail = document.getElementById("item-detail")
const menuItemId = Number(new URLSearchParams(window.location.search).get("id"))
const menuItem = menuArray.find((item) => {
    return item.id === menuItemId
})

if (!menuItem) {
    itemDetail.innerHTML = `
        <div class="item-detail-content">
            <h1>Menu item not found</h1>
            <p>This item may have moved back to the main menu.</p>
        </div>
    `
} else {
    const ingredientsHtml = menuItem.ingredients.length
        ? `<p class="item-detail-description">${menuItem.ingredients.join(", ")}</p>`
        : ""

    const arabicNameHtml = menuItem.arabicName
        ? `<p class="item-detail-arabic" lang="ar" dir="rtl">${menuItem.arabicName}</p>`
        : ""

    document.title = `${menuItem.name} | Eastern Delights`
    itemDetail.innerHTML = `
        <div class="item-detail-media">
            <img class="item-detail-image" src="${getMenuItemImage(menuItem)}" alt="${menuItem.name}" onerror="this.onerror=null; this.src='${getCategoryImage(menuItem)}'">
        </div>
        <div class="item-detail-content">
            <p class="item-detail-category">${menuItem.category}</p>
            <h1>${menuItem.name}</h1>
            ${arabicNameHtml}
            ${ingredientsHtml}
            <p class="item-detail-price">$${menuItem.price.toFixed(2)}</p>
        </div>
    `
}
