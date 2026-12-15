import{z as v,G as h,S as y,y as d,B as b,x as m,D as l,o as f,X as w,Y as P,Z as S,i as _,t as E,a as x,L,$ as R}from"./index-ChtBGSi7.js";const k={snake:"serpent",rer:"rer-runner",flappy:"flappy",tetris:"tetris",g2048:"jeu-2048"};function D(){const e=_(),i=E.me,a=new Date,o=a.toISOString().slice(0,7),c=i.bp?.month?.key===o?i.bp.month.n:0,t=[`bpm_t${String(e.month+1).padStart(2,"0")}`,`bpm_${e.id}_b`,`bpm_${e.id}_f`],s=new Date(a.getFullYear(),a.getMonth()+1,1)-a;return`<section class="card pad-lg bp-theme" style="--th:${e.accent}">
    <div class="row-between"><div class="stack" style="--gap:6px"><span class="label bp-theme-k">Thème du mois · ${l(a.toLocaleDateString("fr-FR",{month:"long"}))}</span><h2 class="h2">${l(e.name)}</h2><span class="muted">${l(e.tag)}. Encore ${Math.ceil(s/864e5)} jours.</span></div><span class="bp-theme-n"><b class="tnum">${c}</b><span class="faint">paliers ce mois</span></span></div>
    <div class="progress"><i style="width:${Math.min(100,c/20*100)}%;background:var(--th)"></i></div>
    <div class="bp-theme-rw">${t.map((p,r)=>{const n=x[p],u=i.owned.includes(p),$=R[r],g=n.type==="frame"?L(i,"lg",{frame:p}):n.type==="banner"?`<span class="pcard bp-ban ${"banner-"+n.banner}"></span>`:`<span class="title-badge">${l(n.name)}</span>`;return`<div class="bp-rw ${u?"got":c>=$?"ok":""}"><div class="bp-rw-prev">${g}</div><b>${l(n.name)}</b><span class="mono xsmall">${u?"DÉBLOQUÉ":$+" PALIERS"}</span></div>`}).join("")}</div>
  </section>`}const T={async mount(e){const i=a=>{const o=h[a.today.game],c=y.filter(s=>s.bp).sort((s,p)=>s.bp-p.bp),t=c.find(s=>s.bp>a.palier);e.innerHTML=`<div class="page">
        <div class="page-head"><span class="eyebrow">Battle Pass · Saison 4</span>
          <h1 class="h1">Palier <b>${a.palier}</b><span class="faint" style="font-weight:300"> / 100</span></h1>
          <p class="lead">Un palier par jour maximum. Chaque jour, un défi tombe sur un des jeux à score. Pas de rattrapage : un jour raté est un jour perdu.</p>
        </div>
        <section class="split">
          <div class="main card pad-lg ${a.today.done?"":"urgent"}" style="gap:18px">
            <span class="label">${a.today.done?"DÉFI DU JOUR · VALIDÉ":"DÉFI DU JOUR · PALIER "+(a.palier+1)}</span>
            <h2 class="h2">${a.today.done?"Validé. <b>À demain.</b>":`${d(a.today.threshold)} ${o.unit}<br><b>au ${o.name}.</b>`}</h2>
            <p class="muted">${a.today.done?`Tu as gagné ${d(b)} Pomels. Le prochain défi tombe demain.`:`Validation automatique à la fin de ta partie si tu atteins le seuil. Récompense : ${d(b)} Pomels.`}</p>
            <div class="row">
              ${a.today.done?"":`<a class="btn btn-primary btn-lg" href="#/${k[a.today.game]}">${m(o.icon)}Jouer au ${l(o.name)}</a>
              <button class="btn btn-ghost" data-reroll>${m("refresh")}Autre défi · ${d(f)} Pomels</button>`}
            </div>
          </div>
          <div class="side card" style="gap:16px">
            <span class="label">Prochaine récompense</span>
            ${t?`<h3 class="card-title">${l(t.name)}</h3><span class="tag zest">Palier ${t.bp} · ${t.type==="title"?"titre":t.type==="name"?"effet de pseudo":"bannière"}</span><p class="muted small">Encore ${t.bp-a.palier} palier${t.bp-a.palier>1?"s":""}.</p>`:'<h3 class="card-title">Tout est <b>débloqué</b>.</h3>'}
            <div class="progress"><i style="width:${a.palier}%"></i></div>
            <span class="muted small">+${d(b)} Pomels à chaque palier, un titre tous les 5, un effet tous les 10.</span>
          </div>
        </section>
        ${D()}
        <section class="section">
          <span class="eyebrow">Les 100 paliers</span>
          <div class="bp-track" role="list">${Array.from({length:100},(s,p)=>{const r=p+1,n=r%5===0;return`<span role="listitem" class="bp-cell ${r<=a.palier?"done":r===a.palier+1?"next":""} ${n?"gift":""}" title="Palier ${r}${n?" · récompense":""}">${r}</span>`}).join("")}</div>
        </section>
        <section class="section">
          <span class="eyebrow">Récompenses</span>
          <div class="grid" style="--min:220px">${c.map(s=>`<div class="card pad-sm ${s.bp<=a.palier?"":"flat"}" style="${s.bp<=a.palier?"border-color:rgba(245,207,74,.35)":""}">
            <span class="row-between"><span class="label">PALIER ${s.bp}</span>${s.bp<=a.palier?`<span class="zest">${m("check")}</span>`:`<span class="faint">${m("lock")}</span>`}</span>
            <b>${l(s.name)}</b><span class="muted xsmall">${s.type==="title"?"Titre":s.type==="name"?"Effet de pseudo":"Bannière animée"}</span></div>`).join("")}</div>
        </section>
      </div>`,e.querySelector("[data-reroll]")?.addEventListener("click",async()=>{if(!await w(`Tirer un nouveau défi sur un autre jeu pour ${d(f)} Pomels ?`,{ok:"Nouveau défi"}))return;const s=await P("bp_reroll").catch(()=>null);s&&(S(`Nouveau défi : ${h[s.today.game].name}`,{ico:"refresh"}),i(s))})};i(await v.call("bp_state"))}};export{T as default};
