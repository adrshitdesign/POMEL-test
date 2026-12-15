import{A as T,x as $,N as u,K as w,D as d,I as f,y as m,O as I,J as k,T as E}from"./index-ChtBGSi7.js";function x(t){if(t<=0)return{d:0,h:0,m:0,s:0};const e=Math.floor(t/1e3);return{d:Math.floor(e/86400),h:Math.floor(e%86400/3600),m:Math.floor(e%3600/60),s:e%60}}const h=t=>String(t).padStart(2,"0");function j(t,e="lg"){return`<div class="lock-art ${e}" aria-hidden="true">
    <svg class="la-slice" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="#F5CF4A"/><circle cx="100" cy="100" r="90" fill="#F6EBD3"/>${Array.from({length:11},(v,c)=>{const i=c/11*Math.PI*2+.05,p=(c+1)/11*Math.PI*2-.05;return`<path d="M100 100 L${100+82*Math.cos(i)} ${100+82*Math.sin(i)} A82 82 0 0 1 ${100+82*Math.cos(p)} ${100+82*Math.sin(p)} Z" fill="#FF7C86"/>`}).join("")}</svg>
    <div class="la-disc">${t.open?`<span class="la-ico">${$(t.icon)}</span>`:'<span class="la-q">?</span>'}</div>
    <div class="la-tape"><span>BIENTÔT · BIENTÔT · BIENTÔT · BIENTÔT · BIENTÔT · BIENTÔT ·</span></div>
  </div>`}const q={mount(t,{feature:e}){const v=()=>{const s=u().find(a=>a.id===e.id)||e,o=w.state?.collective||0,n=Math.max(0,(s.goal||0)-o),l=s.goal?Math.min(100,o/s.goal*100):0,r=s.after?u().find(a=>a.id===s.after):null,M=r&&!r.open,g=u().filter(a=>!a.open&&a.id!==s.id).sort((a,y)=>a.day-y.day).slice(0,3);t.innerHTML=`<div class="page soon-page">
        <section class="soon-hero">
          <div class="stack" style="--gap:22px">
            <span class="eyebrow">Bientôt sur Pomel · ${d(f(s))}</span>
            <h1 class="display">Quelque chose<br><b>se prépare.</b></h1>
            <p class="lead">Indice : <i>${d(s.hint||"")}</i></p>
            ${s.forced===!1?'<div class="alert">L’équipe a mis cette nouveauté en pause. Elle reviendra vite.</div>':`
            <div class="soon-clock" data-clock aria-live="off"></div>
            <p class="muted small">Ouverture prévue le <b style="color:var(--text)">${s.opens_at?new Date(s.opens_at).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}):"—"}</b>${M?`, juste après la ${d(f(r).toLowerCase())}`:""}.</p>`}
          </div>
          ${j(s)}
        </section>

        ${s.forced===!1?"":`<section class="card pad-lg soon-goal">
          <div class="row-between"><span class="label">Objectif de l’étage</span><span class="mono xsmall muted">${m(o)} / ${m(s.goal)} POMELS</span></div>
          <div class="progress lg" role="progressbar" aria-label="Objectif collectif" aria-valuenow="${Math.round(l)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${l}%"></i></div>
          <p class="muted">${n>0?`Encore <b style="color:var(--text)">${m(n)} Pomels</b> gagnés à plusieurs, et ça ouvre avant la date. Roulette, jeux, quêtes : tout compte, sauf les virements entre vous.`:"Objectif atteint : l’ouverture arrive dans quelques instants."}</p>
        </section>`}

        ${g.length?`<section class="section">
          <div class="row-between"><span class="eyebrow">Et ensuite</span><a class="btn btn-quiet btn-sm" href="#/saison">Toute la saison ${$("arrow")}</a></div>
          <div class="soon-next">${g.map(a=>`<a class="card hover soon-mini" href="#/saison"><span class="gt-ico">${$("lock")}</span><span class="label">${a.opens_at?I(a.opens_at).toUpperCase():""}</span><b>${d(f(a))}</b><span class="muted small"><i>${d(a.hint)}</i></span></a>`).join("")}</div>
        </section>`:""}
      </div>`,c()},c=()=>{const s=t.querySelector("[data-clock]");if(!s)return;const b=u().find(l=>l.id===e.id)||e,o=k(b),n=x(o);s.innerHTML=[["jours",n.d],["h",h(n.h)],["min",h(n.m)],["s",h(n.s)]].map(([l,r])=>`<div class="sc-cell"><b class="tnum">${r}</b><span>${l}</span></div>`).join("<i>:</i>"),o<=0&&(clearInterval(i),E())};v();const i=setInterval(c,1e3),p=T.on("features",v);return()=>{clearInterval(i),p()}}};export{x as clock,q as default,j as lockArt};
