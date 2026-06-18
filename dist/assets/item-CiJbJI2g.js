import{n as e,r as t,t as n}from"./menu-media-TuTcxeDc.js";/* empty css                          */var r=document.getElementById(`item-detail`),i=Number(new URLSearchParams(window.location.search).get(`id`)),a=t.find(e=>e.id===i);if(!a)r.innerHTML=`
        <div class="item-detail-content">
            <h1>Menu item not found</h1>
            <p>This item may have moved back to the main menu.</p>
        </div>
    `;else{let t=a.ingredients.length?`<p class="item-detail-description">${a.ingredients.join(`, `)}</p>`:``,i=a.arabicName?`<p class="item-detail-arabic" lang="ar" dir="rtl">${a.arabicName}</p>`:``;document.title=`${a.name} | Eastern Delights`,r.innerHTML=`
        <div class="item-detail-media">
            <img class="item-detail-image" src="${e(a)}" alt="${a.name}" onerror="this.onerror=null; this.src='${n(a)}'">
        </div>
        <div class="item-detail-content">
            <p class="item-detail-category">${a.category}</p>
            <h1>${a.name}</h1>
            ${i}
            ${t}
            <p class="item-detail-price">$${a.price.toFixed(2)}</p>
        </div>
    `}