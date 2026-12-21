/* Tema de Natal: para tirar, apagar este ficheiro, xmas.css e as 2 linhas no index.html */
(()=>{
const hero=document.querySelector('.hero');
const f=document.createElement('div');f.className='flakes';f.setAttribute('aria-hidden','true');
let s='',x=7;const rnd=()=>(x=(x*16807)%2147483647)/2147483647,R=(a,b)=>a+rnd()*(b-a);
for(let i=0;i<70;i++){const z=R(2,6);s+=`<i style="left:${R(0,100)}%;width:${z}px;height:${z}px;opacity:${R(.35,.9)};--dx:${R(-40,40)}px;animation-duration:${R(9,18)}s;animation-delay:-${R(0,18)}s"></i>`}
f.innerHTML=s;hero.prepend(f);
const hat=`<svg class="hat" viewBox="0 0 64 44"><path d="M6 34 C10 12 30 2 46 8 C54 12 58 20 58 28 L48 32 Z" fill="#c8102e" stroke="#7d0718" stroke-width="1.5"/><rect x="2" y="30" width="46" height="10" rx="5" fill="#fff"/><circle cx="58" cy="32" r="6" fill="#fff"/></svg>`;
document.querySelector('.brand').insertAdjacentHTML('beforeend',hat);
const h1=document.querySelector('.hero h1');
h1.insertAdjacentHTML('beforebegin',`<div class="season up" style="--k:0"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/></svg>Pausa de Natal · Boas Festas</div>`);
const star='<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.9 6.9 7.4.6-5.6 4.9 1.7 7.3L12 17.3 5.6 21.2l1.7-7.3L1.7 9l7.4-.6z"/></svg>';
setTimeout(()=>h1.insertAdjacentHTML('beforeend',star),1200);
document.getElementById('heroSub').textContent='A bola está de férias. Classificação, marcadores e 5 ideal continuam aqui até a liga voltar em fevereiro.';
const nx=document.querySelector('.next');
nx.insertAdjacentHTML('afterbegin',`<svg class="bow" viewBox="0 0 64 40" aria-hidden="true"><path d="M32 22 C20 2 4 6 8 18 C11 26 24 25 32 22Z" fill="#0f5132"/><path d="M32 22 C44 2 60 6 56 18 C53 26 40 25 32 22Z" fill="#0f5132"/><path d="M32 22 L22 38 M32 22 L42 38" stroke="#0f5132" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="22" r="5" fill="#e6b84a"/></svg>`);
document.getElementById('nextTitle').textContent='Regresso da liga';
document.getElementById('nextSub').insertAdjacentHTML('afterend',`<div class="pause"><svg viewBox="0 0 40 40"><path d="M20 3 L30 17 H25 L33 28 H24 V35 H16 V28 H7 L15 17 H10Z" fill="#0f5132"/><circle cx="20" cy="4" r="2.5" fill="#e6b84a"/><circle cx="16" cy="20" r="1.6" fill="#c8102e"/><circle cx="25" cy="25" r="1.6" fill="#e6b84a"/><circle cx="18" cy="30" r="1.6" fill="#fff"/></svg><div><b>Sem jogos até fevereiro</b>Estes são os próximos jogos quando a liga voltar.</div></div>`);
const holly='<svg class="holly" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 17 C10 10 4 14 2 10 C6 9 6 5 4 3 C10 4 14 8 16 17Z" fill="#0f5132"/><path d="M16 17 C22 10 28 14 30 10 C26 9 26 5 28 3 C22 4 18 8 16 17Z" fill="#167a4a"/><circle cx="13" cy="19" r="3" fill="#c8102e"/><circle cx="19" cy="19" r="3" fill="#c8102e"/><circle cx="16" cy="23.5" r="3" fill="#a80d26"/></svg>';
document.querySelectorAll('#home h2').forEach(h=>h.insertAdjacentHTML('beforeend',holly));
const ft=document.querySelector('footer .wrap span');ft.outerHTML=`<span class="xm"><svg viewBox="0 0 24 24" fill="#e6b84a"><path d="M12 1.5l2.9 6.9 7.4.6-5.6 4.9 1.7 7.3L12 17.3 5.6 21.2l1.7-7.3L1.7 9l7.4-.6z"/></svg>Boas Festas da FEP League · Época 2026/27</span>`;
})();
