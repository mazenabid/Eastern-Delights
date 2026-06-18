import{n as e,r as t,t as n}from"./menu-media-TuTcxeDc.js";/* empty css                          */var r={"Eastern Sweets":`eastern-sweets-menu`,"Goulash (Filo Pastries)":`goulash-menu`,"Basbousa & Ka'ak":`basbousa-kaak-menu`,"Traditional Baked Goods":`traditional-baked-goods-menu`,"Biscuits & Western Sweets":`biscuits-western-sweets-menu`,"Savory Pastries":`savory-pastries-menu`},i={};function a(e){return t.find(t=>t.id===e)}function o(e){return i[e]||0}function s(e){let t=o(e.id);return t?`
        <button class="menu-quantity-button" type="button" data-basket-action="decrease" aria-label="Remove one ${e.name}">
            -
        </button>
        <span class="menu-quantity-count" aria-label="${t} selected">${t}</span>
        <button class="menu-quantity-button" type="button" data-basket-action="increase" aria-label="Add one ${e.name}">
            +
        </button>
    `:`
            <button class="menu-add-button" type="button" data-basket-action="increase" aria-label="Add ${e.name}">
                +
            </button>
        `}function c(t){let r=t.ingredients.length?`<p class="menu-item-description">${t.ingredients.join(`, `)}</p>`:``,i=t.arabicName?`<span class="menu-item-arabic" lang="ar" dir="rtl">${t.arabicName}</span>`:``;return`
        <article class="menu-item" data-menu-id="${t.id}">
            <img class="menu-item-image" src="${e(t)}" alt="${t.name}" onerror="this.onerror=null; this.src='${n(t)}'">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <span class="menu-item-english">${t.name}</span>
                    ${i}
                </div>
                ${r}
                <div class="menu-item-footer">
                    <a class="menu-image-link" href="item.html?id=${t.id}" aria-label="View images for ${t.name}">
                        Images <span aria-hidden="true">↗</span>
                    </a>
                    <span class="menu-item-price">$${t.price.toFixed(2)}</span>
                </div>
                <div class="menu-item-add" data-menu-id="${t.id}">
                    ${s(t)}
                </div>
            </div>
        </article>
    `}Object.entries(r).forEach(([e,n])=>{let r=document.getElementById(n);r.innerHTML=t.filter(t=>t.category===e).map(c).join(``)});function l(e,t){let n=document.getElementById(e.getAttribute(`aria-controls`));e.setAttribute(`aria-expanded`,String(t)),n.hidden=!t}function u(e){document.querySelectorAll(`.menu-section-toggle`).forEach(t=>{l(t,e)}),document.querySelector(`[data-menu-action="expand"]`).setAttribute(`aria-pressed`,String(e)),document.querySelector(`[data-menu-action="shrink"]`).setAttribute(`aria-pressed`,String(!e))}function d(e,t){let n=o(t.id),r=e.querySelector(`.menu-item-add`);r.innerHTML=s(t),r.classList.toggle(`has-items`,n>0),e.classList.toggle(`is-added`,n>0),e.classList.remove(`just-added`),n>0&&(e.offsetWidth,e.classList.add(`just-added`))}document.querySelector(`.menu-sections`).addEventListener(`click`,e=>{let t=e.target.closest(`.menu-control-pill`);if(t){u(t.dataset.menuAction===`expand`);return}let n=e.target.closest(`.menu-section-toggle`);if(n){l(n,n.getAttribute(`aria-expanded`)!==`true`),document.querySelectorAll(`.menu-control-pill`).forEach(e=>{e.removeAttribute(`aria-pressed`)});return}let r=e.target.closest(`[data-basket-action]`);if(r){let e=r.closest(`.menu-item`),t=Number(e.dataset.menuId),n=a(t),s=r.dataset.basketAction===`increase`?o(t)+1:Math.max(o(t)-1,0);s?i[t]=s:delete i[t],d(e,n);return}let s=e.target.closest(`.menu-item`);s&&console.log(a(Number(s.dataset.menuId)))});var f=`6393826788`,p=document.getElementById(`complete-order-btn`),m=document.getElementById(`order-dialog`),h=document.getElementById(`order-form`),g=document.getElementById(`order-summary`),_=document.getElementById(`order-total`),v=document.getElementById(`order-date`);function y(){return Object.entries(i).map(([e,t])=>{let n=a(Number(e));return{name:n.name,quantity:t,lineTotal:n.price*t}})}p.addEventListener(`click`,()=>{let e=y();if(!e.length){x(p,`Add something first`);return}let t=e.reduce((e,t)=>e+t.lineTotal,0);g.innerHTML=e.map(e=>`<li><span>${e.quantity}× ${e.name}</span><span>$${e.lineTotal.toFixed(2)}</span></li>`).join(``),_.textContent=`Total: $${t.toFixed(2)}`,v.min=new Date().toISOString().split(`T`)[0],m.showModal()}),h.addEventListener(`submit`,e=>{e.preventDefault();let t=y();if(!t.length){m.close();return}let n=b(t,v.value,document.getElementById(`order-time`).value,document.getElementById(`order-notes`).value.trim()),r=`https://wa.me/${f}?text=${encodeURIComponent(n)}`;window.open(r,`_blank`)||(window.location.href=r),m.close()}),document.getElementById(`order-cancel`).addEventListener(`click`,()=>{m.close()});function b(e,t,n,r){let i=`Hi Eastern Delights! I'd like to order:\n\n${e.map(e=>`• ${e.quantity}× ${e.name} — $${e.lineTotal.toFixed(2)}`).join(`
`)}\n\nTotal: $${e.reduce((e,t)=>e+t.lineTotal,0).toFixed(2)}\n\nPickup date: ${t}\nPickup time: ${n}`;return r&&(i+=`\n\nNotes: ${r}`),i+=`

Is this available then?`,i}function x(e,t){let n=e.textContent;e.textContent=t,setTimeout(()=>{e.textContent=n},1800)}