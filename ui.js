/* v4: via le emoji dalle scritte (restano dove sono l'unica icona) */
(()=>{const E=/[\p{Extended_Pictographic}\uFE0F\u200D]|▶(?=\s)/gu,L=/\p{L}{2}/u;
const t=n=>{if(n.nodeType!==3||!L.test(n.data))return;const s=n.data.replace(E,'').replace(/ {2,}/g,' ');if(s!==n.data)n.data=s;};
const walk=n=>{if(n.nodeType===3)return t(n);const w=document.createTreeWalker(n,4);let x;while((x=w.nextNode()))t(x);};
walk(document.body);
new MutationObserver(m=>m.forEach(r=>r.type==='characterData'?t(r.target):r.addedNodes.forEach(walk))).observe(document.body,{subtree:true,childList:true,characterData:true});
const svg=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={zaino:'<path d="M5 10a7 7 0 0 1 14 0v11H5zM9 4V3h6v1M8 14h8v4H8z"/>',premi:'<circle cx="12" cy="9" r="6"/><path d="M8 14l-2 8 6-3 6 3-2-8"/>',altro:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
for(const k in I){const e=document.querySelector(`.tabbtn[data-tab="${k}"] .ti`);if(e)e.innerHTML=svg(I[k]);}
})();

/* v5: lo scrigno sostituisce l'animazione della slot (stessa estrazione, stessi premi) */
const chest=o=>{const c=document.getElementById('slot-machine');if(c)c.classList.toggle('open',o);};
smIdle=()=>chest(false);
smShowWin=()=>chest(true);
smSpin=(prize,calmo,done)=>{const c=document.getElementById('slot-machine');chest(false);if(calmo){chest(true);return done();}c.classList.add('shake');setTimeout(()=>{c.classList.remove('shake');chest(true);done();},1400);};
