import{S as Y,D as i,y as F,x as b,f as J}from"./index-ChtBGSi7.js";import{l as Q,C as c,T as B,t as Z,h as j,s as ce,c as ee,a as te,K as ae,b as ge,S as ue}from"./engine-BYBRFbl0.js";const be={D:"#A3B4A8",C:"#86D19A",B:"#7aa7ff",A:"#FF7C86",S:"#F5CF4A"},re=(a,g)=>`<span class="dg-rank${g?" big":""}" style="background:${be[a]}">${a}</span>`,ne=a=>{let g=0,S=0;for(;g<27.78&&S<30;)g+=(a.accel*Math.max(.12,1-g/a.top)-.0016*g*g-.18)/60,S+=1/60;return S},xe=[["Vitesse de pointe",a=>a.top,46,76,a=>`${Math.round(a.top*3.6)} km/h`],["Accélération",a=>-ne(a),-9.5,-5,a=>`0-100 en ${ne(a).toFixed(1).replace(".",",")} s`],["Adhérence",a=>a.grip,.9,1.2,a=>`${Math.round(a.grip*100)}`],["Braquage",a=>a.steer,.85,1.4,a=>`${Math.round(a.steer*100)}`]],me=`
.dg { position: absolute; inset: 0; pointer-events: none; color: #F4EFE6; font-family: var(--font); z-index: 3; animation: pmFade .25s var(--ease); }
.dg.hidden { display: none; }
.dg > * { pointer-events: auto; }
.dg::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(100deg, rgba(5, 8, 10, .55), transparent 42%), linear-gradient(0deg, rgba(5, 8, 10, .4), transparent 26%); }
.dg-glass { background: rgba(8, 11, 13, .72); border: 1px solid rgba(255, 255, 255, .09); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: 16px; }
.dg-head { position: absolute; top: 14px; left: 16px; max-width: calc(100% - 360px); pointer-events: none; text-shadow: 0 2px 16px rgba(0, 0, 0, .7); }
.dg-head .eyebrow { color: #F5CF4A; }
.dg-name { display: flex; align-items: center; gap: 10px; font: 800 clamp(22px, 3.2vw, 34px)/1.05 var(--font); margin: 6px 0 4px; letter-spacing: -.01em; }
.dg-text { font-size: 13px; color: #cfd6d0; max-width: 340px; margin: 0; }
.dg-rank { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 6px; font: 800 11px var(--mono); color: #16191a; flex: none; }
.dg-rank.big { width: 30px; height: 30px; border-radius: 9px; font-size: 15px; }
.dg-top { position: absolute; top: 12px; right: 12px; display: flex; gap: 8px; }
.dg-btn { height: 36px; padding: 0 14px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, .14); background: rgba(8, 11, 13, .72); color: #F4EFE6; font: 600 13px var(--font); display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
.dg-btn svg { width: 16px; height: 16px; }
.dg-btn.go { background: #F5CF4A; color: #16191a; border-color: #F5CF4A; }
.dg-btn:disabled { opacity: .5; cursor: default; }
.dg-btn:focus-visible, .dg-car:focus-visible, .dg-step:focus-visible, .dg-sw:focus-visible, .dg-arrow:focus-visible { outline: 2px solid #F5CF4A; outline-offset: 2px; }
.dg-cars { position: absolute; left: 16px; bottom: 14px; display: flex; align-items: center; gap: 6px; padding: 6px; }
.dg-arrow { width: 34px; height: 34px; border-radius: 10px; border: 0; background: transparent; color: #F4EFE6; display: grid; place-items: center; cursor: pointer; }
.dg-arrow svg { width: 18px; height: 18px; }
.dg-car { position: relative; width: 40px; height: 40px; border-radius: 11px; border: 1px solid rgba(255, 255, 255, .1); background: rgba(255, 255, 255, .04); display: grid; place-items: center; cursor: pointer; padding: 0; }
.dg-car[aria-checked="true"] { border-color: #F5CF4A; background: rgba(245, 207, 74, .16); box-shadow: 0 0 0 3px rgba(245, 207, 74, .18); }
.dg-car .lk { position: absolute; right: -3px; bottom: -3px; width: 14px; height: 14px; color: #F4EFE6; background: #16191a; border-radius: 5px; padding: 2px; }
.dg-car .on { position: absolute; top: -4px; right: -4px; width: 9px; height: 9px; border-radius: 50%; background: #86D19A; box-shadow: 0 0 0 2px #16191a; }
.dg-hint { position: absolute; left: 50%; bottom: 74px; transform: translateX(-50%); font: 600 10px var(--mono); letter-spacing: .14em; color: rgba(244, 239, 230, .6); pointer-events: none; white-space: nowrap; }
.dg-panel { position: absolute; top: 58px; right: 12px; bottom: 12px; width: 300px; overflow: auto; padding: 14px; display: flex; flex-direction: column; gap: 14px; scrollbar-width: thin; }
.dg-sec { display: flex; flex-direction: column; gap: 8px; }
.dg-label { font: 600 10px var(--mono); letter-spacing: .16em; text-transform: uppercase; color: #A3B4A8; display: flex; justify-content: space-between; gap: 8px; }
.dg-stat { display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; font-size: 12px; }
.dg-stat b { font: 600 12px var(--mono); color: #F4EFE6; }
.dg-bar { grid-column: 1 / -1; height: 5px; border-radius: 3px; background: rgba(255, 255, 255, .1); overflow: hidden; position: relative; }
.dg-bar i { position: absolute; inset: 0 auto 0 0; border-radius: 3px; background: #F5CF4A; }
.dg-bar i.base { background: rgba(245, 207, 74, .45); }
.dg-tune { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 6px; font-size: 12px; }
.dg-tune small { display: block; color: #A3B4A8; font-size: 11px; }
.dg-steps { display: flex; align-items: center; gap: 4px; }
.dg-step { width: 26px; height: 26px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, .14); background: transparent; color: #F4EFE6; display: grid; place-items: center; cursor: pointer; padding: 0; }
.dg-step svg { width: 14px; height: 14px; }
.dg-step:disabled { opacity: .35; cursor: default; }
.dg-pip { width: 9px; height: 9px; border-radius: 3px; background: rgba(255, 255, 255, .12); }
.dg-pip.on { background: #F5CF4A; }
.dg-sws { display: flex; flex-wrap: wrap; gap: 8px; }
.dg-sw { position: relative; width: 30px; height: 30px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, .18); cursor: pointer; padding: 0; }
.dg-sw.on { border-color: #F5CF4A; box-shadow: 0 0 0 3px rgba(245, 207, 74, .25); }
.dg-sw .lk { position: absolute; right: -4px; bottom: -4px; width: 14px; height: 14px; color: #F5CF4A; background: #16191a; border-radius: 5px; padding: 2px; }
.dg-act { display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 12px; background: rgba(255, 255, 255, .05); font-size: 12px; line-height: 1.4; }
.dg-act .ok { color: #86D19A; }
.dg-act .dg-btn { justify-content: center; height: 40px; }
.dg-credits { font-size: 11px; color: #A3B4A8; }
.dg-credits summary { cursor: pointer; }
.dg-credits a { color: inherit; }
.dg-credits ul { margin: 6px 0 0; padding-left: 16px; }
/* cadre étroit : l'image garde la voiture et le choix, le panneau passe dessous */
.dg-sheet { width: var(--fw); max-width: 100%; color: var(--text); }
.dg-sheet .dg-panel { position: static; width: auto; overflow: visible; border-radius: var(--r-lg); background: var(--surface); border: 1px solid var(--line-2); backdrop-filter: none; }
.dg-sheet .dg-label, .dg-sheet .dg-tune small, .dg-sheet .dg-credits { color: var(--muted); }
.dg-sheet .dg-stat b, .dg-sheet .dg-step { color: var(--text); }
.dg-sheet .dg-step { border-color: var(--line-3); }
.dg-sheet .dg-bar, .dg-sheet .dg-pip { background: var(--line-2); }
.dg-sheet .dg-act { background: var(--surface-2); }
.dg-sheet .dg-act .ok { color: var(--leaf); }
.dg.narrow .dg-head { max-width: calc(100% - 120px); top: 10px; left: 12px; }
.dg.narrow .dg-name { font-size: 20px; margin: 2px 0 0; }
.dg.narrow .dg-text, .dg.narrow .dg-hint, .dg.narrow .dg-top .go { display: none; }
.dg.narrow .dg-cars { left: 50%; transform: translateX(-50%); bottom: 8px; padding: 4px; gap: 4px; }
.dg.narrow .dg-car { width: 34px; height: 34px; }
.dg.narrow .dg-top { top: 8px; right: 8px; }
`;function $e(a,{me:g,act:S,confirmBox:se,toast:oe,best:N,engine:I,onClose:de,play:ie}){if(!document.getElementById("dg-css")){const e=document.createElement("style");e.id="dg-css",e.textContent=me,document.head.appendChild(e)}const R=a.closest("[data-frame]")||a.parentElement,x=document.createElement("div");x.className="dg-sheet",x.hidden=!0,R.after(x),a.className="dg hidden";let r=Q(g().owned),n=r.car,P=0,m=null,k=!1,h=!1;const U=Y.filter(e=>e.type==="car"&&e.cat==="paint"),A=e=>Y.find(s=>s.id===e),_=(e,s)=>s.includes(e.id)?"owned":e.req&&!s.includes(e.req)?"req":e.reqScore!=null&&P<e.reqScore?"permis":"buy",G='<span class="lk">'+b("lock")+"</span>",T=()=>{k&&I.showroom?.({car:n,paint:m??(n===r.car?r.paint[n]:null)??null})},H=()=>{const e=g().owned,s=Z(e);c.find(t=>t.id===n);const u=j(n,e),$=u&&n===r.car,l=ee($?r:{car:n,tune:{moteur:0,boite:0,pneus:0,direction:0}}),v=ee({car:n,tune:{moteur:0,boite:0,pneus:0,direction:0}}),C=Object.values(r.tune).reduce((t,d)=>t+d,0),o=r.paint[r.car]||null,p=A(te(n)),E=p&&_(p,e),w=ae.map(A).find(t=>!e.includes(t.id)),z=(t,d,L)=>Math.round(Math.max(.05,Math.min(1,(t-d)/(L-d)))*100);let y="";if(u)$||(y=`<button class="dg-btn go" data-use="${n}">${b("car")}Prendre cette voiture</button>`);else{const t=`Permis : un tour en moins de <b>${J("drive",p.reqScore)}</b><br><span style="opacity:.7">Ton record : ${P?J("drive",P):"aucun"}</span>`;E==="req"?y=`<span>Débloque d’abord la ${i(c.find(d=>te(d.id)===p.req)?.name||A(p.req).name)}.</span><span>${t}</span>`:E==="permis"?y=`<span>${t}</span><button class="dg-btn" disabled>${b("lock")}${F(p.price)} Pomels</button>`:y=`<span class="ok">Permis obtenu.</span><button class="dg-btn go" data-buy="${p.id}">${b("car")}Acheter · ${F(p.price)} Pomels</button>`}return`<div class="dg-sec">${xe.map(([t,d,L,D,pe])=>`<div class="dg-stat"><span>${t}</span><b>${pe(l)}</b><span class="dg-bar"><i style="width:${z(d(l),L,D)}%"></i><i class="base" style="width:${z(d(v),L,D)}%"></i></span></div>`).join("")}</div>
      ${y?`<div class="dg-act">${y}</div>`:""}
      ${$?`<div class="dg-sec"><span class="dg-label"><span>Réglages</span><span>${s-C} / ${s} libre${s-C>1?"s":""}</span></span>
        ${ge.map(t=>{const d=r.tune[t.id];return`<div class="dg-tune"><span><b>${t.name}</b><small>${t.text} +${Math.round(d*t.k*100)} %</small></span>
          <span class="dg-steps"><button class="dg-step" data-tune="${t.id}" data-d="-1" aria-label="${t.name} moins" ${d<=0?"disabled":""}>${b("minus")}</button>
          ${Array.from({length:B},(L,D)=>`<i class="dg-pip${D<d?" on":""}"></i>`).join("")}
          <button class="dg-step" data-tune="${t.id}" data-d="1" aria-label="${t.name} plus" ${d>=B||C>=s?"disabled":""}>${b("plus")}</button></span></div>`}).join("")}
        <div class="dg-tune"><small style="grid-column:1/-1">Préparation : ${ae.map(t=>`<span style="color:${e.includes(t)?"#F5CF4A":"inherit"}">${i(A(t).name)}</span>`).join(" · ")}</small>
          ${w&&_(w,e)==="buy"?`<button class="dg-btn" data-buy="${w.id}" style="grid-column:1/-1;justify-content:center">+2 points de réglage · ${F(w.price)} Pomels</button>`:""}</div></div>
      <div class="dg-sec"><span class="dg-label"><span>Peinture</span><span>${i(U.find(t=>t.id===(m??o))?.name||"D’origine")}</span></span><div class="dg-sws" role="radiogroup" aria-label="Peinture">
        <button class="dg-sw ${m??o?"":"on"}" data-paint="" title="Couleur d’origine" aria-label="Couleur d’origine" style="background:repeating-linear-gradient(45deg,#333 0 4px,#555 4px 8px)"></button>
        ${U.map(t=>{const d=e.includes(t.id);return`<button class="dg-sw ${(m??o)===t.id?"on":""}" data-paint="${t.id}" title="${i(t.name)}${d?"":" · "+F(t.price)+" Pomels"}" aria-label="${i(t.name)}${d?"":", "+F(t.price)+" Pomels"}" style="background:${t.value}">${d?"":G}</button>`}).join("")}
      </div></div>`:""}
      <details class="dg-credits"><summary>Crédits des modèles 3D</summary>
        <ul>${c.map(t=>`<li>« ${i(t.credit.title)} » par <a href="${t.credit.url}" target="_blank" rel="noopener">${i(t.credit.author)}</a>, CC-BY 4.0 (en jeu : ${i(t.name)})</li>`).join("")}
        ${ue.map(t=>`<li>« ${i(t.title)} » par <a href="${t.url}" target="_blank" rel="noopener">${i(t.author)}</a>, ${i(t.license)}</li>`).join("")}</ul>
        <p style="margin:6px 0 0">Modèles optimisés pour le web. Logos de marques masqués.</p></details>`},f=()=>{if(!k)return;const e=g().owned;j(r.car,e)||(r.car=c[0].id),h=R.clientWidth<620;const s=c.find(l=>l.id===n),u=j(n,e),$=c.indexOf(s);a.classList.toggle("narrow",h),a.innerHTML=`<div class="dg-head"><span class="eyebrow">Garage · ${$+1}/${c.length}</span>
        <div class="dg-name">${re(s.rank,!0)}<span>${i(s.name)}</span></div>
        <p class="dg-text">${i(s.text)}${u&&n===r.car?' <b style="color:#86D19A">Au volant.</b>':""}</p></div>
      <div class="dg-top"><button class="dg-btn go" data-play>${b("play")}Jouer</button><button class="dg-btn" data-close aria-label="Fermer le garage">${b("close")}${h?"":"Fermer"}</button></div>
      <div class="dg-cars dg-glass" role="radiogroup" aria-label="Voitures, de la moins bonne à la meilleure">
        <button class="dg-arrow" data-step="-1" aria-label="Voiture précédente"><span style="display:grid;transform:scaleX(-1)">${b("chevron")}</span></button>
        ${c.map(l=>{const v=j(l.id,e);return`<button class="dg-car" role="radio" aria-checked="${l.id===n}" data-car="${l.id}" title="${i(l.name)}" aria-label="${i(l.name)}, rang ${l.rank}${v?"":", à débloquer"}">${re(l.rank)}${v?l.id===r.car?'<i class="on"></i>':"":G}</button>`}).join("")}
        <button class="dg-arrow" data-step="1" aria-label="Voiture suivante">${b("chevron")}</button></div>
      ${h?"":'<span class="dg-hint">GLISSE POUR TOURNER AUTOUR · ← → POUR CHANGER</span>'}
      ${h?"":`<div class="dg-panel dg-glass">${H()}</div>`}`,x.hidden=!h,x.innerHTML=h?`<div class="dg-panel">${H()}</div>`:""},q=()=>{ce(r),f(),T()},K=async(e,s)=>{const u=A(e);return!await se(s||`Acheter « ${i(u.name)} » pour ${F(u.price)} Pomels ?`,{ok:"Acheter"})||!await S("shop_buy",{id:e}).catch(()=>null)?!1:(oe(`${i(u.name)} : c’est à toi.`,{ico:"car"}),!0)},O=e=>{if(n=e,m=null,j(n,g().owned)&&n!==r.car)return r.car=n,q();f(),T(),N?.().then(s=>{P=s,f()})},V=async e=>{if(e.target.closest("[data-close]"))return M.close();if(e.target.closest("[data-play]"))return M.close(!0),ie?.();const s=e.target.closest("[data-step]");if(s){const o=(c.findIndex(p=>p.id===n)+ +s.dataset.step+c.length)%c.length;return O(c[o].id)}const u=e.target.closest("[data-car]");if(u)return O(u.dataset.car);const $=e.target.closest("[data-use]");if($)return r.car=n=$.dataset.use,q();const l=e.target.closest("[data-buy]");if(l){const o=A(l.dataset.buy);return await K(o.id)?(o.cat==="model"&&(r.car=n=o.car),q()):void 0}const v=e.target.closest("[data-tune]");if(v){const o=v.dataset.tune,p=+v.dataset.d,E=Object.values(r.tune).reduce((z,y)=>z+y,0),w=r.tune[o]+p;return w<0||w>B||p>0&&E>=Z(g().owned)?void 0:(r.tune[o]=w,q())}const C=e.target.closest("[data-paint]");if(C){const o=C.dataset.paint||null;if(o&&!g().owned.includes(o)){m=o,f(),T();const p=A(o),E=await K(o,`Acheter la peinture « ${i(p.name)} » pour ${F(p.price)} Pomels ? Elle sera disponible sur toutes tes voitures.`);if(m=null,!E){f(),T();return}}r.paint[r.car]=o,q()}},X=e=>{if(!(!k||e.target.closest?.("input, textarea, select"))){if(e.key==="Escape")e.preventDefault(),M.close();else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const s=(c.findIndex(u=>u.id===n)+(e.key==="ArrowLeft"?-1:1)+c.length)%c.length;O(c[s].id)}}},le=()=>{k&&R.clientWidth<620!==h&&f()},W=new ResizeObserver(le);W.observe(R),a.addEventListener("click",V),x.addEventListener("click",V),window.addEventListener("keydown",X);const M={open(){r=Q(g().owned),n=r.car,m=null,k=!0,a.classList.remove("hidden"),f(),T(),N?.().then(e=>{P=e,f()}),a.querySelector("[data-close]")?.focus({preventScroll:!0})},close(e){k&&(k=!1,m=null,a.classList.add("hidden"),x.hidden=!0,x.innerHTML="",e||I.showroom?.(null),de?.(e))},dispose(){W.disconnect(),window.removeEventListener("keydown",X),x.remove()}};return M}export{$e as mountGarage};
