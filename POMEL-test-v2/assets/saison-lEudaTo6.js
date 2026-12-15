import{A as v,m as g,K as m,D as o,I as u,y as p,x as r,N as h,J as b,E,ap as y}from"./index-xNMMFawf.js";function w({compact:d=!1}={}){const e=m.state;if(!e)return"";const l=g.map(s=>({...s,...e.features.find(a=>a.id===s.id)})),c=Math.max(...l.map(s=>s.goal)),i=e.collective||0,n=Math.min(100,i/c*100),t=l.filter(s=>!s.open).sort((s,a)=>s.day-a.day)[0];return`<div class="season-track ${d?"compact":""}">
    <div class="st-bar"><i style="width:${n}%"></i>${l.map(s=>`<span class="st-pin ${s.open?"open":""} ${t&&s.id===t.id?"next":""}" style="left:${s.goal/c*100}%" title="${o(u(s))} · ${p(s.goal)} Pomels">${r(s.open?"check":"lock")}</span>`).join("")}</div>
    <div class="row-between mono xsmall muted"><span>L’ÉTAGE A GAGNÉ ${p(i)} POMELS DEPUIS LE LANCEMENT</span>${t?`<span>PROCHAIN PALIER : ${p(t.goal)}</span>`:"<span>TOUT EST OUVERT</span>"}</div>
  </div>`}const A={mount(d){const e=()=>{const i=m.state,n=h(),t=n.filter(s=>s.open).length;d.innerHTML=`<div class="page">
        <div class="page-head"><span class="eyebrow">Saison 4 · Agrume</span>
          <h1 class="h1">La saison s’ouvre<br><b>petit à petit.</b></h1>
          <p class="lead">Au lancement, le socle est là : roulette, arcade, chat, boutique. Le reste arrive au fil des semaines, à sa date, ou plus tôt si l’étage gagne assez de Pomels ensemble. Ce qui se cache derrière ? Surprise.</p>
        </div>
        <section class="card pad-lg stack" style="--gap:18px">
          <div class="row-between"><span class="label">Objectif collectif</span><span class="tag ${t===n.length?"leaf":"zest"}">${t} / ${n.length} ouvertes</span></div>
          ${w()}
        </section>
        <ol class="season-list">${[...n].sort((s,a)=>s.day-a.day).map(s=>{const a=b(s),$=s.open?`<span class="tag leaf">${r("check")}Ouvert</span>`:s.forced===!1?'<span class="tag">En pause</span>':`<span class="tag zest">${a>0?"Dans "+E(a):"Imminent"}</span>`;return`<li class="sl-row ${s.open?"open":""}">
            <span class="sl-day mono">${new Date(s.opens_at).toLocaleDateString("fr-FR",{day:"numeric",month:"short"}).toUpperCase()}</span>
            <span class="sl-dot">${r(y(s))}</span>
            <div class="sl-body"><b>${o(u(s))}</b><span class="muted small">${s.open?o(s.pitch):`<i>${o(s.hint)}</i>`}</span></div>
            <div class="sl-side">${$}<span class="mono xsmall faint">OU ${p(s.goal)} POMELS</span></div>
            ${s.open&&s.routes[0]?`<a class="sl-link" href="#/${s.routes[0]}" aria-label="Ouvrir ${o(s.name)}"></a>`:""}
          </li>`}).join("")}</ol>
        ${i?.is_admin?`<a class="btn btn-ghost" href="#/admin" style="align-self:flex-start">${r("gear")}Piloter les ouvertures</a>`:""}
      </div>`};e();const l=v.on("features",e),c=setInterval(e,3e4);return()=>{l(),clearInterval(c)}}};export{A as default,w as seasonTrack};
