const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-ChtBGSi7.js","./index-Cz7Aymxy.css"])))=>i.map(i=>d[i]);
import{ao as R,z as E,D as A,a2 as M,a6 as T,q as S,a1 as C,_ as k}from"./index-ChtBGSi7.js";function D(n,d){let r="login",a=0,s=null,t=!1,c=!1;n.innerHTML=`
  <div class="login">
    <svg class="login-bg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#F5CF4A"/><circle cx="100" cy="100" r="90" fill="#F6EBD3"/><path d="${w(100,100,82,11,.045)}" fill="#FF7C86"/></svg>
    <header class="login-head">${R(26)}<div class="row mono xsmall muted" style="gap:20px;letter-spacing:.12em"><span>SAISON 04 · AGRUME</span><span class="row" style="gap:8px"><span class="dot leaf pulse"></span>MODE DÉMO</span></div></header>
    <main class="login-main">
      <section class="login-copy">
        <span class="eyebrow">01 · Entrée</span>
        <h1 class="display">Badge-toi.<br><b>On t’attendait.</b></h1>
        <p class="lead">Nouvelle saison, nouveaux jeux, même RER. Tape ton pseudo et ton mot de passe, puis glisse ton badge dans le lecteur.</p>
        <div class="pills" role="tablist">
          <button class="pill on" role="tab" aria-selected="true" data-tab="login">Connexion</button>
          <button class="pill" role="tab" aria-selected="false" data-tab="create">Créer un compte</button>
        </div>
        <form class="stack login-form" style="--gap:14px" autocomplete="on">
          <label class="field"><span>Pseudo</span><input class="input" name="pseudo" maxlength="20" autocomplete="username" placeholder="ex. Zeste_92" required></label>
          <label class="field"><span>Mot de passe</span><input class="input" name="password" type="password" maxlength="64" autocomplete="current-password" placeholder="6 caractères minimum" required></label>
          <div class="alert hidden" data-alert></div>
          <button class="btn btn-ghost sr-only" type="submit">Entrer</button>
        </form>
        <p class="hint">Mode démo : crée un compte avec n’importe quel pseudo, tout reste dans ton navigateur.</p>
      </section>
      <section class="login-reader">
        <div class="track" data-track>
          <div class="track-line" aria-hidden="true"></div>
          <div class="track-chev mono" aria-hidden="true">›››</div>
          <button class="badge-card" type="button" data-badge aria-label="Glisser le badge dans le lecteur pour entrer">
            <span class="bc-top"></span>
            <svg class="bc-slice" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#F5CF4A"/><circle cx="100" cy="100" r="90" fill="#F6EBD3"/><path d="${w(100,100,82,11,.045)}" fill="#FF7C86"/></svg>
            <span class="bc-logo">Pomel.</span>
            <span class="bc-chip"></span>
            <span class="bc-label mono">BADGE COLLABORATEUR</span>
            <span class="bc-name" data-bname>Ton pseudo</span>
            <span class="bc-mat mono">PM-${String(Math.floor(1e3+Math.random()*8999))} · S04</span>
          </button>
          <div class="reader"><span class="reader-led" data-led></span><span class="reader-slot"></span><span class="mono xsmall muted" style="letter-spacing:.14em">LECTEUR</span></div>
        </div>
        <div class="login-status" role="status" data-status><span class="mono xsmall muted" style="letter-spacing:.12em">● Glisse le badge vers le lecteur — ou appuie dessus</span></div>
      </section>
    </main>
    <footer class="login-foot mono xsmall muted"><span>POMEL — PLATEFORME INTERNE · VERSAILLES</span><span>DA · ADRSHITDESIGN</span></footer>
  </div>`;const o=n.querySelector(".login-form"),l=n.querySelector("[data-badge]"),b=n.querySelector("[data-track]"),p=n.querySelector("[data-led]"),u=n.querySelector("[data-status]"),f=n.querySelector("[data-alert]"),v=()=>Math.max(60,b.clientWidth-l.offsetWidth-64),m=e=>{l.style.transition=e?"transform 520ms cubic-bezier(.2,.9,.25,1.2)":"none",l.style.transform=`translateX(${a}px) rotate(${s?-2:0}deg)`},x=e=>{f.textContent=e,f.classList.remove("hidden")};n.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{r=e.dataset.tab,n.querySelectorAll("[data-tab]").forEach(i=>{i.classList.toggle("on",i===e),i.setAttribute("aria-selected",String(i===e))}),o.password.autocomplete=r==="create"?"new-password":"current-password",f.classList.add("hidden")})),o.pseudo.addEventListener("input",()=>{n.querySelector("[data-bname]").textContent=o.pseudo.value.trim()||"Ton pseudo"}),o.addEventListener("submit",e=>{e.preventDefault(),h()});async function h(){if(c||t)return;f.classList.add("hidden");const e=o.pseudo.value.trim(),i=o.password.value;if(!e||!i){x("Tape ton pseudo et ton mot de passe d’abord."),a=0,m(!0),o.pseudo.focus();return}c=!0,a=v(),m(!0),u.innerHTML='<span class="mono xsmall muted" style="letter-spacing:.12em">LECTURE DU BADGE…</span>';try{r==="create"?await E.signUp({pseudo:e,password:i}):await E.signIn({pseudo:e,password:i}),t=!0,p.classList.add("ok");const g=new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});u.innerHTML=`<div class="stack" style="--gap:4px"><span class="mono xsmall leaf" style="letter-spacing:.14em">ACCÈS AUTORISÉ · ${g}</span><span style="font-size:20px">Bonjour <b>${A(e)}</b>. Le RER C t’a laissé passer.</span></div>`;const y=l.getBoundingClientRect();M(y.right,y.top+y.height/2,34),setTimeout(async()=>{await d(),r==="create"&&$()},1100)}catch(g){c=!1,a=0,m(!0),p.classList.add("ko"),setTimeout(()=>p.classList.remove("ko"),900),u.innerHTML='<span class="mono xsmall flesh" style="letter-spacing:.12em">ACCÈS REFUSÉ</span>',x(g.userFacing?g.message:"Connexion impossible pour l’instant. Réessaie.")}}l.addEventListener("pointerdown",e=>{c||t||(s={start:e.clientX-a,moved:!1},l.setPointerCapture?.(e.pointerId),m(!1))}),l.addEventListener("pointermove",e=>{if(!s)return;const i=Math.min(v(),Math.max(0,e.clientX-s.start));Math.abs(i-a)>3&&(s.moved=!0),a=i,m(!1)});const L=()=>{if(!s)return;const e=s.moved;s=null,!e||a>=v()*.78?h():(a=0,m(!0))};l.addEventListener("pointerup",L),l.addEventListener("pointercancel",L),l.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),h())}),setTimeout(()=>o.pseudo.focus(),50)}function $(){return T({title:"Tu jouais déjà en <b>saison 3</b> ?",body:`<p class="lead" style="font-size:16px">Relie ton ancien compte : tu récupères ton Wrapped S3, ton avatar, le titre « Vétéran All Star » (plus « Top 10 », « Podium » ou « Champion·ne » selon ton classement) et ${S.toLocaleString("fr-FR")} Pomels de bienvenue. Tes anciens Pomels ne sont pas transférés.</p>
      <form class="stack" data-action="submit:link">
        <label class="field"><span>Ancien pseudo (S3)</span><input class="input" name="pseudo" required maxlength="20"></label>
        <label class="field"><span>Ancien mot de passe</span><input class="input" name="password" type="password" required></label>
        <p class="hint">Démo : essaie le pseudo « ancien_pomel » et le mot de passe « demo ».</p>
        <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close">Plus tard</button><button class="btn btn-primary" type="submit">Relier mon compte</button></div>
      </form>`,actions:{link:async(d,r,a)=>{try{await E.linkS3({pseudo:d.pseudo.value,password:d.password.value}),a(),C(S,"Retour d’un vétéran"),M(),(await k(async()=>{const{refreshMe:s}=await import("./index-ChtBGSi7.js").then(t=>t.av);return{refreshMe:s}},__vite__mapDeps([0,1]),import.meta.url)).refreshMe()}catch(s){let t=d.querySelector(".alert");t||(t=document.createElement("div"),t.className="alert",d.prepend(t)),t.textContent=s.userFacing?s.message:"Liaison impossible pour l’instant."}}}})}function w(n,d,r,a,s){let t="";for(let c=0;c<a;c++){const o=c/a*Math.PI*2+s,l=(c+1)/a*Math.PI*2-s,b=(p,u)=>`${(n+Math.cos(p)*u).toFixed(2)} ${(d+Math.sin(p)*u).toFixed(2)}`;t+=`M${b((o+l)/2,6)} L${b(o,r)} A${r} ${r} 0 0 1 ${b(l,r)} Z `}return t}export{D as mountLogin,$ as offerS3,w as segPath};
