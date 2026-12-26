(()=>{
const $=s=>document.querySelector(s), K="rda_v1";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let S={done:{},mis:{},checks:[]};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(K)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const tag=t=>`<span class="tag ${TAGS[t][1]}">${TAGS[t][0]}</span>`;
const allRoots=CAPS.flatMap(c=>c.raices);
const xp=()=>allRoots.filter(r=>S.done[r.id]).reduce((a,r)=>a+r.xp,0)+CAPS.filter(c=>S.mis[c.id]).length*5;
const maxXp=allRoots.reduce((a,r)=>a+r.xp,0)+CAPS.length*5;
const nivel=()=>{const x=Math.round(xp()/maxXp*80);let n=NIVELES[0].n;NIVELES.forEach(l=>{if(x>=l.min)n=l.n});return [n,x]};
const walked=c=>c.raices.filter(r=>S.done[r.id]).length;
const unlocked=i=>i===0||walked(CAPS[i-1])>=2;
const days=ts=>Math.floor((Date.now()-ts)/864e5);
function head(){const [n,x]=nivel();$("#lvl").textContent=`${n} · ${x}/80`}
function banner(){const l=S.checks[S.checks.length-1];if(!l)return `<div class="banner">Cuando quieras, escribe abajo cómo te sientes hoy. La primera entrada abre tu historia de seguimiento.</div>`;
 const d=days(l.ts);if(d>=5)return `<div class="banner">Hace ${d} días que no te escribes. Un minuto abajo, en «cómo te sientes hoy», mantiene el hilo.</div>`;
 if(d>=3)return `<div class="banner">Han pasado ${d} días desde tu última entrada: ¿cómo estás hoy?</div>`;return ""}
function home(){const [n,x]=nivel();
 return `<h1>Raíces del Aliento</h1><p class="mut">Un libro-aventura donde tus decisiones echan raíces. Cada capítulo tiene tres raíces: recorre al menos dos para abrir el siguiente, y vuelve cuando quieras. Eres <b>${n}</b> y llevas ${x} de 80 puntos.</p>
 <div class="bar"><i style="width:${x/80*100}%"></i></div>${banner()}
 <div class="grid">${CAPS.map((c,i)=>unlocked(i)?`<a class="node" href="#/c/${c.id}"><b>${esc(c.titulo)}</b><small class="mut">${esc(c.nivel)} · ${walked(c)}/3 raíces${S.mis[c.id]?" · misión ✓":""}</small></a>`:`<div class="node lock"><b>${esc(c.titulo)}</b><small class="mut">🔒 Recorre dos raíces del capítulo anterior</small></div>`).join("")}</div>`}
function chapter(id){const i=CAPS.findIndex(c=>c.id===id),c=CAPS[i];if(!c)return home();if(!unlocked(i))return `<p>Este capítulo aún está cerrado.</p><a href="#/">Volver</a>`;
 return `<a href="#/">← El mapa</a><h1>${esc(c.titulo)}</h1><p>${esc(c.intro)}</p>
 <h2>¿Qué raíz sigues?</h2>${c.raices.map(r=>`<a class="choice" href="#/r/${r.id}" style="text-decoration:none"><b>${S.done[r.id]?"✓ ":""}${esc(r.t)}</b><small>${esc(r.d)} · +${r.xp} puntos</small></a>`).join("")}
 <div class="card"><b>Misión del capítulo</b><p>${esc(c.mision)}</p><label><input type="checkbox" id="mis" ${S.mis[c.id]?"checked":""} style="width:auto"> La hice (+5)</label></div>
 ${i<CAPS.length-1?`<p>${unlocked(i+1)?`<a class="btn" href="#/c/${CAPS[i+1].id}" style="text-decoration:none">Seguir al capítulo siguiente →</a>`:`<span class="mut">Recorre dos raíces para abrir el siguiente capítulo.</span>`}</p>`:`<p class="mut">Has llegado al fruto. Vuelve atrás cuando quieras: el árbol sigue creciendo.</p>`}`}
function root(id){const c=CAPS.find(c=>c.raices.some(r=>r.id===id)),r=allRoots.find(r=>r.id===id);if(!r)return home();
 const idx=c.raices.indexOf(r),next=c.raices[idx+1];
 return `<a href="#/c/${c.id}">← ${esc(c.titulo)}</a><h1>${esc(r.t)}</h1><p>${tag(r.tag)}</p>${r.aviso?`<div class="warn"><b>⚠️ Con aviso.</b> Aquí hay temas con riesgo (retenciones, hiperventilación, plantas con interacciones, meditación intensa). Léelo en el curso con sus avisos completos y consulta antes si tienes problemas de corazón, tensión, epilepsia, embarazo o antecedentes psiquiátricos.</div>`:""}
 <p>${esc(r.txt)}</p><p>Para profundizar con fuentes: <a href="${BASE}${r.link[0]}" target="_blank" rel="noopener">${esc(r.link[1])}</a>.</p>
 <p><button class="btn" id="done">${S.done[r.id]?"Ya recorrida ✓ (quitar)":"He recorrido esta raíz (+"+r.xp+")"}</button></p>
 <h2>Y ahora…</h2><a class="choice" href="#/c/${c.id}" style="text-decoration:none">Volver al capítulo y elegir otra raíz</a>${next?`<a class="choice" href="#/r/${next.id}" style="text-decoration:none">Seguir por «${esc(next.t)}»</a>`:""}`}
function sugerir(txt){const hits=ASOC.filter(a=>a.k.test(txt));return hits}
function seguimiento(){const l=S.checks[S.checks.length-1];if(!l||l.seg||!l.sug||!l.sug.length||Date.now()-l.ts<12*36e5)return "";
 return `<div class="card"><b>Antes de nada, mirando atrás</b><p class="mut">Hace ${Math.max(1,days(l.ts))} día(s) escribiste: «${esc(l.text.slice(0,200))}». Te sugerí ${esc(l.sug.map(s=>s.ej.split(";")[0]).join(" · "))}.</p>
 <label>¿Cómo te sientes ahora respecto a eso? (1 mal – 5 bien)</label><select id="s-mood">${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join("")}</select>
 <label>¿Hiciste los ejercicios?</label><select id="s-did"><option>Sí</option><option>En parte</option><option>No</option></select>
 <label>¿Notaste cambio?</label><select id="s-ef"><option>Me siento mejor</option><option>Igual</option><option>Peor</option></select>
 <label>Nota (opcional)</label><textarea id="s-nota" rows="2"></textarea><p><button class="btn" id="s-save">Guardar seguimiento</button></p></div>`}
function checkbox(){const hist=S.checks.slice(-8).reverse();
 return `<hr><h2>🌱 Cómo te sientes hoy</h2>${seguimiento()}<div class="card"><p class="mut">Escribe como quieras: emoción, cuerpo, bloqueos. Lo que escribes se guarda <b>solo en este navegador</b>. Las sugerencias son <b>asociaciones de la tradición (🟡), no un diagnóstico</b>.</p>
 <textarea id="ck" rows="4" placeholder="Hoy me noto…"></textarea><label>Ánimo ahora (1 mal – 5 bien)</label><select id="ck-m">${[1,2,3,4,5].map(n=>`<option ${n===3?"selected":""}>${n}</option>`).join("")}</select>
 <p><button class="btn" id="ck-go">Guardar y ver sugerencias</button></p><div id="ck-out"></div></div>
 ${hist.length?`<div class="card hist"><b>Tu progreso</b><div class="bar"><i style="width:${hist.reduce((a,h)=>a+(h.seg?+h.seg.mood:+h.mood),0)/hist.length*20}%"></i></div>${hist.map(h=>`<div>${new Date(h.ts).toLocaleDateString("es-ES")} · ánimo ${h.mood}${h.seg?` → ${h.seg.mood} (${esc(h.seg.ef)})`:""}<br><span class="mut">${esc(h.text.slice(0,140))}</span></div>`).join("")}</div>`:""}
 <p><button class="btn sec" id="exp">Copiar copia de seguridad</button> <button class="btn sec" id="imp">Restaurar</button></p>`}
function render(){head();const h=location.hash||"#/",p=h.split("/");let v;
 if(p[1]==="c")v=chapter(p[2]);else if(p[1]==="r")v=root(p[2]);else v=home();
 $("#app").innerHTML=v+checkbox();window.scrollTo(0,0);wire()}
function wire(){
 const m=$("#mis");if(m)m.onchange=()=>{const id=location.hash.split("/")[2];S.mis[id]=m.checked;save();render()};
 const d=$("#done");if(d)d.onclick=()=>{const id=location.hash.split("/")[2];S.done[id]=!S.done[id];save();render()};
 const go=$("#ck-go");if(go)go.onclick=()=>{const txt=$("#ck").value.trim();if(!txt)return;const out=$("#ck-out");
  if(ALARM.test(txt)){S.checks.push({ts:Date.now(),text:txt,mood:+$("#ck-m").value,sug:[]});save();
   out.innerHTML=`<div class="warn"><b>Esto es más importante que cualquier ejercicio.</b> Lo que describes puede necesitar atención profesional ahora. Si hay dolor o opresión en el pecho, falta de aire o desmayo, llama al 112. Si piensas en hacerte daño, llama al 024 (línea de atención a la conducta suicida en España, gratuita) o al 112, o habla con una persona de confianza. No esperes a que pase.</div>`;return}
  const s=sugerir(txt);S.checks.push({ts:Date.now(),text:txt,mood:+$("#ck-m").value,sug:s.map(a=>({ej:a.ej,org:a.org}))});save();
  out.innerHTML=s.length?`<div class="warn" style="border-color:#d6b25e;background:#262313"><b>Asociaciones de la tradición, no diagnóstico.</b> ${s.map(a=>`<p>🟡 <b>${esc(a.org)}</b> · ${esc(a.chakra)}.<br><b>Ejercicio suave:</b> ${esc(a.ej)}.<br><b>Bebida:</b> ${esc(a.beb)}.</p>`).join("")}<p class="mut">Mira las precauciones de cada planta en <a href="${BASE}alimentacion" target="_blank" rel="noopener">Alimentación y plantas</a>. Si el malestar persiste o empeora, consulta a un profesional. La próxima vez que entres te preguntaré cómo te fue.</p></div>`:`<div class="banner">Guardado. No he encontrado una asociación clara; prueba a describir qué notas en el cuerpo o qué emoción hay. Si el malestar persiste, consulta a un profesional.</div>`};
 const sv=$("#s-save");if(sv)sv.onclick=()=>{const l=S.checks[S.checks.length-1];l.seg={ts:Date.now(),mood:+$("#s-mood").value,did:$("#s-did").value,ef:$("#s-ef").value,nota:$("#s-nota").value};save();render()};
 const ex=$("#exp");if(ex)ex.onclick=async()=>{const t=JSON.stringify(S);try{await navigator.clipboard.writeText(t);ex.textContent="Copiado ✓"}catch(e){prompt("Copia este texto:",t)}};
 const im=$("#imp");if(im)im.onclick=()=>{const t=prompt("Pega aquí tu copia de seguridad:");if(!t)return;try{S=Object.assign({done:{},mis:{},checks:[]},JSON.parse(t));save();render()}catch(e){alert("El texto no es una copia válida.")}};
}
window.addEventListener("hashchange",render);render();
})();
