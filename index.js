import { menuArray } from './data.js'
import { getMenuItemImage, getCategoryImage } from './menu-media.js'

const categoryContainers = {
    "Eastern Sweets": "eastern-sweets-menu",
    "Goulash (Filo Pastries)": "goulash-menu",
    "Basbousa & Ka'ak": "basbousa-kaak-menu",
    "Traditional Baked Goods": "traditional-baked-goods-menu",
    "Biscuits & Western Sweets": "biscuits-western-sweets-menu",
    "Savory Pastries": "savory-pastries-menu"
}

const basket = {}

function getMenuItemById(menuItemId) {
    return menuArray.find((menuItem) => {
        return menuItem.id === menuItemId
    })
}

function getMenuItemQuantity(menuItemId) {
    return basket[menuItemId] || 0
}

function getAddControlHtml(menuItem) {
    const quantity = getMenuItemQuantity(menuItem.id)

    if (!quantity) {
        return `
            <button class="menu-add-button" type="button" data-basket-action="increase" aria-label="Add ${menuItem.name}">
                +
            </button>
        `
    }

    return `
        <button class="menu-quantity-button" type="button" data-basket-action="decrease" aria-label="Remove one ${menuItem.name}">
            -
        </button>
        <span class="menu-quantity-count" aria-label="${quantity} selected">${quantity}</span>
        <button class="menu-quantity-button" type="button" data-basket-action="increase" aria-label="Add one ${menuItem.name}">
            +
        </button>
    `
}

function getMenuItemHtml(menuItem) {
    const ingredientsHtml = menuItem.ingredients.length
        ? `<p class="menu-item-description">${menuItem.ingredients.join(', ')}</p>`
        : ""

    const arabicNameHtml = menuItem.arabicName
        ? `<span class="menu-item-arabic" lang="ar" dir="rtl">${menuItem.arabicName}</span>`
        : ""

    return `
        <article class="menu-item" data-menu-id="${menuItem.id}">
            <img class="menu-item-image" src="${getMenuItemImage(menuItem)}" alt="${menuItem.name}" onerror="this.onerror=null; this.src='${getCategoryImage(menuItem)}'">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <span class="menu-item-english">${menuItem.name}</span>
                    ${arabicNameHtml}
                </div>
                ${ingredientsHtml}
                <div class="menu-item-footer">
                    <a class="menu-image-link" href="item.html?id=${menuItem.id}" aria-label="View images for ${menuItem.name}">
                        Images <span aria-hidden="true">↗</span>
                    </a>
                    <span class="menu-item-price">$${menuItem.price.toFixed(2)}</span>
                </div>
                <div class="menu-item-add" data-menu-id="${menuItem.id}">
                    ${getAddControlHtml(menuItem)}
                </div>
            </div>
        </article>
    `
}

Object.entries(categoryContainers).forEach(([category, containerId]) => {
    const container = document.getElementById(containerId)
    const categoryItems = menuArray.filter((menuItem) => menuItem.category === category)

    container.innerHTML = categoryItems.map(getMenuItemHtml).join("")
})

function setSectionExpanded(sectionToggle, isExpanded) {
    const menuContainer = document.getElementById(sectionToggle.getAttribute("aria-controls"))

    sectionToggle.setAttribute("aria-expanded", String(isExpanded))
    menuContainer.hidden = !isExpanded
}

function setAllSectionsExpanded(isExpanded) {
    document.querySelectorAll(".menu-section-toggle").forEach((sectionToggle) => {
        setSectionExpanded(sectionToggle, isExpanded)
    })

    document.querySelector('[data-menu-action="expand"]').setAttribute("aria-pressed", String(isExpanded))
    document.querySelector('[data-menu-action="shrink"]').setAttribute("aria-pressed", String(!isExpanded))
}

function updateAddControl(menuItemElement, menuItem) {
    const quantity = getMenuItemQuantity(menuItem.id)
    const addControl = menuItemElement.querySelector(".menu-item-add")

    addControl.innerHTML = getAddControlHtml(menuItem)
    addControl.classList.toggle("has-items", quantity > 0)
    menuItemElement.classList.toggle("is-added", quantity > 0)
    menuItemElement.classList.remove("just-added")

    if (quantity > 0) {
        void menuItemElement.offsetWidth
        menuItemElement.classList.add("just-added")
    }
}

document.querySelector(".menu-sections").addEventListener("click", (event) => {
    const menuControl = event.target.closest(".menu-control-pill")

    if (menuControl) {
        setAllSectionsExpanded(menuControl.dataset.menuAction === "expand")
        return
    }

    const sectionToggle = event.target.closest(".menu-section-toggle")

    if (sectionToggle) {
        const isExpanded = sectionToggle.getAttribute("aria-expanded") === "true"

        setSectionExpanded(sectionToggle, !isExpanded)
        document.querySelectorAll(".menu-control-pill").forEach((control) => {
            control.removeAttribute("aria-pressed")
        })

        return
    }

    const basketButton = event.target.closest("[data-basket-action]")

    if (basketButton) {
        const menuItemElement = basketButton.closest(".menu-item")
        const menuItemId = Number(menuItemElement.dataset.menuId)
        const menuItem = getMenuItemById(menuItemId)
        const nextQuantity = basketButton.dataset.basketAction === "increase"
            ? getMenuItemQuantity(menuItemId) + 1
            : Math.max(getMenuItemQuantity(menuItemId) - 1, 0)

        if (nextQuantity) {
            basket[menuItemId] = nextQuantity
        } else {
            delete basket[menuItemId]
        }

        updateAddControl(menuItemElement, menuItem)

        return
    }

    const menuItemElement = event.target.closest(".menu-item")

    if (!menuItemElement) {
        return
    }

    console.log(getMenuItemById(Number(menuItemElement.dataset.menuId)))
})

// Replace with your WhatsApp business number — digits only, including country code.
const WHATSAPP_NUMBER = "6393826788"

const completeOrderButton = document.getElementById("complete-order-btn")
const orderDialog = document.getElementById("order-dialog")
const orderForm = document.getElementById("order-form")
const orderSummary = document.getElementById("order-summary")
const orderTotal = document.getElementById("order-total")
const orderDate = document.getElementById("order-date")

function getOrderLines() {
    return Object.entries(basket).map(([id, quantity]) => {
        const menuItem = getMenuItemById(Number(id))
        return { name: menuItem.name, quantity, lineTotal: menuItem.price * quantity }
    })
}

completeOrderButton.addEventListener("click", () => {
    const lines = getOrderLines()

    if (!lines.length) {
        flashButton(completeOrderButton, "Add something first")
        return
    }

    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0)

    orderSummary.innerHTML = lines
        .map((line) => `<li><span>${line.quantity}× ${line.name}</span><span>$${line.lineTotal.toFixed(2)}</span></li>`)
        .join("")
    orderTotal.textContent = `Total: $${total.toFixed(2)}`
    orderDate.min = new Date().toISOString().split("T")[0]

    orderDialog.showModal()
})

orderForm.addEventListener("submit", (event) => {
    event.preventDefault()

    const lines = getOrderLines()
    if (!lines.length) {
        orderDialog.close()
        return
    }

    const message = buildOrderMessage(
        lines,
        orderDate.value,
        document.getElementById("order-time").value,
        document.getElementById("order-notes").value.trim()
    )
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    if (!window.open(whatsappUrl, "_blank")) {
        window.location.href = whatsappUrl
    }

    orderDialog.close()
})

document.getElementById("order-cancel").addEventListener("click", () => {
    orderDialog.close()
})

function buildOrderMessage(lines, date, time, notes) {
    const itemsText = lines
        .map((line) => `• ${line.quantity}× ${line.name} — $${line.lineTotal.toFixed(2)}`)
        .join("\n")
    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0)

    let message = `Hi Eastern Delights! I'd like to order:\n\n${itemsText}\n\nTotal: $${total.toFixed(2)}\n\nPickup date: ${date}\nPickup time: ${time}`
    if (notes) {
        message += `\n\nNotes: ${notes}`
    }
    message += `\n\nIs this available then?`

    return message
}

function flashButton(button, message) {
    const originalText = button.textContent
    button.textContent = message
    setTimeout(() => {
        button.textContent = originalText
    }, 1800)
}
