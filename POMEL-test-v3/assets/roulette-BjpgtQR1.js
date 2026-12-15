import{R as i,y as c,A as d,t as p,x as m,E as v}from"./index-B9ihkzE8.js";import{m as f}from"./fruit-CD9DORKO.js";import"./login-ChA4f15Q.js";const b={mount(a){const l=i.reduce((t,n)=>t+n.w,0);a.innerHTML=`<div class="page">
      <section class="hero">
        <div class="hero-text">
          <span class="eyebrow">Roulette · 1 tirage par jour</span>
          <h1 class="display">Lance<br><b>le pomelo.</b></h1>
          <p class="lead">Attrape le fruit et lance-le d’un coup sec, comme une roue. Il s’arrête sur un quartier : c’est ton gain du jour. Ouverture chaque matin à 9h15.</p>
          <div class="row" data-state></div>
          <div class="card deep" style="max-width:560px">
            <span class="label">Probabilités</span>
            <div class="stack" style="--gap:8px">${i.map(t=>`<div class="row" style="gap:12px;flex-wrap:nowrap"><b class="tnum" style="width:70px">${c(t.amount)}</b><div class="progress sm" style="flex:1"><i style="width:${t.w/52*100}%"></i></div><span class="mono xsmall muted" style="width:40px;text-align:right">${Math.round(t.w/l*100)} %</span></div>`).join("")}</div>
          </div>
        </div>
        <div class="hero-fruit" data-fruit></div>
      </section>
    </div>`;const e=f(a.querySelector("[data-fruit]"),{size:520}),r=a.querySelector("[data-state]"),o=()=>{const t=p.me,n=(()=>{const s=new Date;return(s.getHours()>9||s.getHours()===9&&s.getMinutes()>=15)&&s.setDate(s.getDate()+1),s.setHours(9,15,0,0),s-Date.now()})();r.innerHTML=t.can_spin?`<button class="btn btn-primary btn-lg" data-spin>${m("roulette")}Lancer pour moi</button><span class="muted small">ou lance le fruit à la main</span>`:`<span class="tag ${t.spun_today?"leaf":""}">${t.spun_today?"Tirage fait aujourd’hui":"Pas encore ouvert"}</span><span class="muted small">Prochain tirage dans ${v(n)}</span>`,r.querySelector("[data-spin]")?.addEventListener("click",()=>e.spin())};o();const u=d.on("me",()=>{o(),e.caption()});return()=>{u(),e.dispose()}}};export{b as default};
