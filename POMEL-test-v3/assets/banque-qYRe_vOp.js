import{t as y,y as s,x as d,ab as P,Z as v,X as C,D as p,Y as h,z as L,A as _,a3 as T,an as H,g as q,a1 as R,a2 as x}from"./index-B9ihkzE8.js";import{j as B,a as M}from"./fruit-CD9DORKO.js";import{a as j}from"./picker-D_L3QC9Z.js";import"./login-ChA4f15Q.js";const V={roulette:"Roulette",streak:"Série",gift:"Cadeau",transfer:"Virement",shop:"Boutique",bet:"Paris",quete:"Quêtes",mission:"Missions",hotel:"Hôtel",marche:"Marché Noir",snake:"Serpent",rer:"RER Runner",flappy:"Flappy",tetris:"Tetris",g2048:"2048",weekly:"Classement hebdo",battlepass:"Battle Pass",pfc:"PFC",jardin:"Verger",pokepom:"PokePom",carriere:"Carrière",group:"Groupe",welcome:"Bienvenue",veteran:"Vétéran",proverbe:"Proverbe"},O={async mount(e,{arg:E}){let u="all";const i=y.me;e.innerHTML=`<div class="page">
      <section class="bank-hero">
        <div class="txt">
          <span class="eyebrow">Banque</span>
          <h1 class="h1">Ton bocal,<br><b data-bal>${s(i.balance)} Pomels.</b></h1>
          <div class="kpis" style="max-width:560px">
            <div class="kpi"><span class="label">Gagné en S4</span><span class="v" data-earned>${s(i.total_earned)}</span></div>
            <div class="kpi"><span class="label">Dépensé</span><span class="v" data-spent>${s(i.total_spent)}</span></div>
          </div>
        </div>
        <div class="jar-wrap">${B(i.balance)}</div>
      </section>

      <section class="grid" style="--min:300px">
        <div class="card" data-streak></div>
        <div class="card" data-gift></div>
        <form class="card" data-transfer>
          <span class="label">Virement</span>
          <h3 class="card-title">Envoyer des <b>Pomels</b></h3>
          <button type="button" class="btn btn-ghost" data-pick>${d("user")}<span data-to>Choisir un·e destinataire</span></button>
          <div class="form-row"><label class="field"><span>Montant</span><input class="input" name="amount" type="number" min="1" inputmode="numeric" placeholder="500"></label>
          <label class="field"><span>Motif</span><input class="input" name="note" maxlength="60" placeholder="Pour le café"></label></div>
          <button class="btn btn-primary" type="submit">${d("send")}Envoyer</button>
        </form>
      </section>

      <section class="section">
        <div class="row-between"><span class="eyebrow">Historique</span>
          <div class="pills" role="tablist">${[["all","Tout"],["in","Gains"],["out","Dépenses"]].map(([t,a])=>`<button class="pill ${t==="all"?"on":""}" data-filter="${t}" role="tab">${a}</button>`).join("")}</div></div>
        <ul class="list" data-history><li class="muted">Chargement…</li></ul>
      </section>
    </div>`;const g=()=>{const t=y.me,a=t.streak,n=a.claimed_today?a.days:a.days>=5?0:a.days;e.querySelector("[data-streak]").innerHTML=`<span class="label">Série quotidienne</span>
        <h3 class="card-title"><b>${a.days}</b> jour${a.days>1?"s":""} d’affilée</h3>
        <div class="row" style="gap:6px;flex-wrap:nowrap">${q.map((l,r)=>`<div class="kpi" style="flex:1;padding:10px;align-items:center;${r<n?"background:var(--flesh-soft);border-color:rgba(255,124,134,.4)":""}"><span class="label">J${r+1}</span><b class="tnum small">${l>=1e3?l/1e3+"k":l}</b></div>`).join("")}</div>
        <div class="spacer"></div>
        ${a.claimed_today?'<span class="tag leaf" style="height:40px;justify-content:center">Validée aujourd’hui</span>':`<button class="btn btn-pink" data-claim>${d("flame")}Valider ma série · +${s(q[n])}</button>`}`,e.querySelector("[data-claim]")?.addEventListener("click",async l=>{const r=await h("streak_claim").catch(()=>null);if(r){R(r.reward,`Série jour ${r.day}/5`);const b=l.target.getBoundingClientRect();x(b.left+b.width/2,b.top)}})},$=()=>{const t=y.me;e.querySelector("[data-gift]").innerHTML=`<span class="label">Cadeau surprise</span>
        <h3 class="card-title">Offre un <b>cadeau</b></h3>
        <p class="muted small">Le système offre de 1 à 1 000 Pomels à la personne de ton choix. Une fois par jour, ça ne te coûte rien.</p>
        <div class="spacer"></div>
        ${t.gift_today?'<span class="tag leaf" style="height:40px;justify-content:center">Cadeau déjà offert aujourd’hui</span>':`<button class="btn btn-primary" data-giftbtn>${d("gift")}Offrir un cadeau</button>`}`,e.querySelector("[data-giftbtn]")?.addEventListener("click",k)},k=async()=>{const t=await j({title:"À qui offrir le <b>cadeau</b> ?"});if(!t)return;const a=await h("gift_send",{to:t.id}).catch(()=>null);a&&(v(`<b>${s(a.amount)} Pomels</b> offerts à ${p(a.to)}.`,{ico:"gift"}),x())};let c=null;const o=e.querySelector("[data-transfer]");o.querySelector("[data-pick]").addEventListener("click",async()=>{const t=await j({title:"Virement à…"});t&&(c=t,o.querySelector("[data-to]").textContent=t.pseudo)}),o.addEventListener("submit",async t=>{t.preventDefault();const a=P(o);if(!c){v("Choisis d’abord un·e destinataire.",{kind:"err",ico:"info"});return}const n=parseInt(a.amount,10);if(!(n>0)||!await C(`Envoyer <b>${s(n)} Pomels</b> à ${p(c.pseudo)} ?`,{ok:"Envoyer"}))return;await h("transfer",{to:c.id,amount:n,note:a.note}).catch(()=>null)&&(v(`Virement de ${s(n)} Pomels envoyé.`,{ico:"send"}),o.reset(),f())});let w=[];const S=()=>{const t=w.filter(a=>u==="all"||(u==="in"?a.amount>0:a.amount<0));e.querySelector("[data-history]").innerHTML=t.length?t.map(a=>`<li>
        <span class="tag ${a.amount>=0?"leaf":""}" style="min-width:110px;justify-content:center">${p(V[a.type]||a.type)}</span>
        <span class="li-main"><span class="ellipsis">${p(a.label)}</span><span class="muted xsmall">${T(a.at)}</span></span>
        <b class="tnum ${a.amount>=0?"leaf":"flesh"}">${H(a.amount)}</b></li>`).join(""):'<li class="muted">Rien ici pour l’instant.</li>'},f=async()=>{w=await L.call("history",{limit:80}).catch(()=>[]),S()};e.querySelectorAll("[data-filter]").forEach(t=>t.addEventListener("click",()=>{u=t.dataset.filter,e.querySelectorAll("[data-filter]").forEach(a=>a.classList.toggle("on",a===t)),S()})),g(),$(),f(),E==="cadeau"&&!i.gift_today&&setTimeout(k,200);let m=i.balance;return _.on("me",t=>{g(),$(),t.balance!==m&&(M(e,m,t.balance),m=t.balance,e.querySelector("[data-bal]").textContent=`${s(t.balance)} Pomels.`,e.querySelector("[data-earned]").textContent=s(t.total_earned),e.querySelector("[data-spent]").textContent=s(t.total_spent),f())})}};export{O as default};
