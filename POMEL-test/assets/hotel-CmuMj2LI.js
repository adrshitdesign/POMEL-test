import{x as l,ab as p,Y as c,Z as o,z as u,t as n,L as m,a0 as v,E as b,D as y,y as h,X as f,a2 as g}from"./index-ChtBGSi7.js";const x={async mount(a){a.innerHTML=`<div class="page">
      <div class="page-head"><span class="eyebrow">Hôtel des Ventes</span><h1 class="h1">Invente un titre,<br><b>vends-le 24 heures.</b></h1>
      <p class="lead">Chaque jour, tu peux mettre en vente un titre de ton invention. Pendant 24 h, tout le monde peut l’acheter, autant de fois qu’il y a d’acheteurs. Chaque vente te rapporte son prix.</p></div>
      <form class="card pad-lg" data-form>
        <span class="label">Nouveau titre <span data-limit></span></span>
        <div class="row" style="align-items:flex-end">
          <label class="field grow"><span>Le titre</span><input class="input" name="name" maxlength="50" required placeholder="Survivant du RER C"></label>
          <label class="field" style="width:180px"><span>Prix</span><input class="input" name="price" type="number" min="1" required value="2500"></label>
          <button class="btn btn-primary" data-submit>${l("gavel")}Mettre en vente</button>
        </div>
      </form>
      <section class="section"><span class="eyebrow">En vente</span><div class="grid" style="--min:300px" data-list></div></section>
    </div>`;const s=a.querySelector("[data-form]"),d=()=>{s.querySelector("[data-submit]").disabled=!!n.me.hotel_today,a.querySelector("[data-limit]").textContent=n.me.hotel_today?"· déjà mis en vente aujourd’hui":"· 1 par jour"};s.addEventListener("submit",async t=>{t.preventDefault();const e=p(s);await c("hotel_create",{name:e.name,price:+e.price}).catch(()=>null)&&(o("Titre en vente pour 24 h.",{ico:"gavel"}),s.reset(),i())});const i=async()=>{const t=await u.call("hotel_list");a.querySelector("[data-list]").innerHTML=t.map(e=>{const r=e.creator_id===n.me.id;return`<article class="card">
          <div class="row-between"><div class="row">${m(e.creator,"sm")}${v(e.creator)}</div><span class="tag">${l("clock")}${b(new Date(e.created_at).getTime()+864e5-Date.now())}</span></div>
          <div class="shop-preview"><span class="title-badge" style="font-size:16px;height:34px">${y(e.name)}</span></div>
          <div class="row-between"><span class="small muted">${e.buyers.length} acheteur${e.buyers.length>1?"s":""}</span>
          <div class="row"><b class="tnum zest">${h(e.price)}</b>${r?'<span class="tag">Ton titre</span>':e.bought?'<span class="tag leaf">Acheté</span>':`<button class="btn btn-primary btn-sm" data-buy="${e.id}" ${n.me.balance>=e.price?"":"disabled"}>Acheter</button>`}</div></div>
        </article>`}).join("")||`<div class="empty">${l("gavel")}<span>Rien en vente en ce moment.</span></div>`,d()};a.addEventListener("click",async t=>{const e=t.target.closest("[data-buy]");if(!e||!await f("Acheter ce titre ? Il ira dans ton profil, tu pourras l’équiper.",{ok:"Acheter"}))return;await c("hotel_buy",{id:e.dataset.buy}).catch(()=>null)&&(o("Titre ajouté à ton profil.",{ico:"check"}),g(),i())}),i()}};export{x as default};
