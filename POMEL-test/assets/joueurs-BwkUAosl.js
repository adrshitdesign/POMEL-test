import{z as o,a9 as i,D as t,L as c,a0 as d,aa as p,y as u,x as m}from"./index-ChtBGSi7.js";const w={async mount(s){s.innerHTML=`<div class="page">
      <div class="page-head"><span class="eyebrow">Joueurs</span><h1 class="h1">Tout l’étage,<br><b>en un coup d’œil.</b></h1></div>
      <label class="field" style="max-width:420px"><span>Rechercher</span><input class="input" data-q placeholder="Pseudo…"></label>
      <div class="grid" style="--min:260px" data-list></div>
    </div>`;const n=await o.call("profiles_list"),l=(e="")=>{const r=n.filter(a=>a.pseudo.toLowerCase().includes(e.toLowerCase()));s.querySelector("[data-list]").innerHTML=r.map(a=>`<a class="card hover pcard ${i(a)}" href="#/joueur/${t(a.id)}" style="color:inherit">
        <div class="row" style="flex-wrap:nowrap">${c(a,"lg")}<div class="stack grow" style="--gap:4px">${d(a,{link:!1})}${p(a)}</div></div>
        <div class="row-between"><span class="mono xsmall muted">${a.group?t(a.group.name.toUpperCase()):"SANS GROUPE"}</span><b class="tnum small">${u(a.balance)} <span class="muted" style="font-weight:400">Pomels</span></b></div>
      </a>`).join("")||`<div class="empty">${m("search")}<span>Personne avec ce pseudo.</span></div>`};l(),s.querySelector("[data-q]").addEventListener("input",e=>l(e.target.value))}};export{w as default};
