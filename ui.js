/* v4: via le emoji dalle scritte (restano dove sono l'unica icona) */
(()=>{const E=/[\p{Extended_Pictographic}\uFE0F\u200D]|▶(?=\s)/gu,L=/\p{L}{2}/u;
const t=n=>{if(n.nodeType!==3||!L.test(n.data))return;const s=n.data.replace(E,'').replace(/ {2,}/g,' ');if(s!==n.data)n.data=s;};
const walk=n=>{if(n.nodeType===3)return t(n);const w=document.createTreeWalker(n,4);let x;while((x=w.nextNode()))t(x);};
walk(document.body);
new MutationObserver(m=>m.forEach(r=>r.type==='characterData'?t(r.target):r.addedNodes.forEach(walk))).observe(document.body,{subtree:true,childList:true,characterData:true});
for(const k of ['zaino','premi','altro']){const e=document.querySelector(`.tabbtn[data-tab="${k}"] .ti`);if(e)e.innerHTML=`<img src="icone/${k}.webp" alt="" width="38" height="38">`;}
})();

/* v5: lo scrigno sostituisce l'animazione della slot (stessa estrazione, stessi premi) */
const chest=o=>{const c=document.getElementById('slot-machine');if(c)c.classList.toggle('open',o);};
smIdle=()=>chest(false);
smShowWin=()=>chest(true);
smSpin=(prize,calmo,done)=>{const c=document.getElementById('slot-machine');chest(false);if(calmo){chest(true);return done();}c.classList.add('shake');setTimeout(()=>{c.classList.remove('shake');chest(true);done();},1400);};
