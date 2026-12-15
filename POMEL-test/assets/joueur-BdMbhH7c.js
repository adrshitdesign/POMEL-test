import{t as i,z as h,x as l,a9 as k,L as _,a0 as w,ak as x,D as e,G as S,e as u,a3 as j,O as E,v as o,al as b,y as c,aj as p,f as H,a6 as L,Y as $,Z as v,a2 as C,a as f}from"./index-ChtBGSi7.js";import{f as D}from"./feed-CDjQDPBk.js";import{a as g}from"./network-ChbcJukT.js";const T={async mount(n,{arg:r}){if(r===i.me.id){location.hash="#/profil";return}const s=await h.call("profile_get",{id:r}).catch(()=>null);if(!s){n.innerHTML=`<div class="page"><div class="empty">${l("user")}<span>Joueur introuvable.</span></div></div>`;return}n.innerHTML=`<div class="page">
      <section class="profile-card pcard ${k(s)}">
        ${_(s,"xl")}
        <div class="stack grow" style="--gap:10px">
          <span class="eyebrow">Profil</span>
          <h1 class="h1" style="font-weight:800">${w(s,{link:!1})}</h1>
          <div class="row">${x(s)}${s.group?`<span class="tag">${l("group")}${e(s.group.name)}</span>`:""}${s.team?`<span class="tag"><span class="dot" style="background:${g[s.team].color}"></span>${e(g[s.team].name)}</span>`:""}${s.veteran?`<span class="tag zest">${l("star")}Vétéran S3</span>`:""}</div>
          ${s.status?`<p class="mood-line"><span>${e(s.status.emoji)}</span>${e(s.status.text||"Humeur du jour")}</p>`:""}
          ${s.bio?`<p class="muted">${e(s.bio)}</p>`:""}
          ${s.last_game?`<span class="mono xsmall muted">DERNIÈRE PARTIE : ${e(S[s.last_game.game]?.name||"").toUpperCase()} · ${e(u(s.last_game.game,s.last_game.score)).toUpperCase()} · ${j(s.last_game.at).toUpperCase()}</span>`:""}
          <span class="mono xsmall faint">ARRIVÉ·E LE ${E(s.created_at).toUpperCase()}</span>
        </div>
        <div class="stack" style="--gap:8px">
          <button class="btn btn-primary" data-gift ${i.me.gift_today?"disabled":""}>${l("gift")}Cadeau surprise</button>
          <button class="btn btn-ghost" data-duel>${l("trophy")}Défier sur un jeu</button>
          ${o("pfc")?`<a class="btn btn-ghost" href="#/pfc/${e(s.id)}">${l("rock")}Défier au PFC</a>`:""}
          ${o("quetes")?`<a class="btn btn-ghost" href="#/quetes/${e(s.id)}">${l("sword")}Lui donner une quête</a>`:""}
        </div>
      </section>
      ${b(s,f)?`<section class="section"><span class="eyebrow">Sa vitrine</span>${b(s,f)}</section>`:""}
      <section class="kpis">
        <div class="kpi"><span class="label">Solde</span><span class="v">${c(s.balance)}</span></div>
        <div class="kpi"><span class="label">Gagné en S4</span><span class="v">${c(s.total_earned)}</span></div>
        ${o("battlepass")?`<div class="kpi"><span class="label">Battle Pass</span><span class="v">${s.bp_palier}</span></div>`:""}
        <div class="kpi"><span class="label">Série</span><span class="v">${s.streak_days} j</span></div>
        <div class="kpi"><span class="label">Objets</span><span class="v">${s.owned_count}</span></div>
      </section>
      <section class="split">
        <div class="main section"><span class="eyebrow">Records</span>
          <ul class="list">${p().map(([t,a])=>`<li>${l(a.icon)}<span class="li-main">${a.name}</span><b class="tnum">${s.best[t]?a.timeBase?H(t,s.best[t]):c(s.best[t])+' <span class="muted small" style="font-weight:400">'+a.unit+"</span>":'<span class="faint">—</span>'}</b></li>`).join("")}</ul></div>
        <div class="side section"><span class="eyebrow">Activité récente</span>
          <ul class="list feed">${s.feed.length?s.feed.map(t=>D(t,{relative:!0})).join(""):'<li class="muted">Rien de récent.</li>'}</ul></div>
      </section>
    </div>`,n.querySelector("[data-duel]")?.addEventListener("click",()=>{const t=i.me.best||{};p().filter(([a])=>(i.me.scores?.[a]?.best||t[a]||0)>0),L({title:`Défier <b>${e(s.pseudo)}</b>`,body:`<form class="stack" data-action="submit:send"><p class="muted small">Ton meilleur score devient la cible. ${e(s.pseudo)} a 24 h pour le battre : s’il y arrive, il empoche 150 Pomels et le double de ta mise. Sinon, ta mise te revient.</p>
          <label class="field"><span>Jeu</span><select class="input" name="game">${p().map(([a,d])=>`<option value="${a}">${d.name}</option>`).join("")}</select></label>
          <label class="field"><span>Mise (facultatif, 2 000 max)</span><input class="input" type="number" name="stake" min="0" max="2000" step="50" value="0"></label>
          <div class="row" style="justify-content:flex-end"><button class="btn btn-primary">${l("trophy")}Lancer le défi</button></div></form>`,actions:{send:async(a,d,y)=>{const m=await $("duel_create",{to:s.id,game:a.game.value,stake:+a.stake.value||0}).catch(()=>null);m&&(v(`Défi lancé : ${u(a.game.value,m.target)} à battre.`,{ico:"trophy"}),y())}}})}),n.querySelector("[data-gift]")?.addEventListener("click",async t=>{const a=await $("gift_send",{to:s.id}).catch(()=>null);a&&(v(`<b>${c(a.amount)} Pomels</b> offerts à ${e(a.to)}.`,{ico:"gift"}),C(),t.target.disabled=!0)})}};export{T as default};
