(function(){
"use strict";
const Q=window.QG, P=Q.PAGES, tag=Q.tag, callout=Q.callout, esc=Q.esc, $=Q.$, $$=Q.$$;
const S=()=>Q.S;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
Q.xpTotal=()=>{const s=S();return (s.xp||0)+s.diary.length*15+Object.values(s.checks).filter(Boolean).length*20+Object.values(s.tareas).filter(Boolean).length*5};

/* ---- plan ---- */
P.plan=()=>{const s=S();const done=s.semanas||{};
 const rows=PLAN16.map(p=>`<tr><td><input type="checkbox" data-sem="${p[0]}" ${done[p[0]]?"checked":""}></td><td><b>Sem. ${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join("");
 return `<div class="crumb">Empezar</div><h1>Plan de 16 semanas</h1><p class="lead">Un calendario <b>orientativo</b>: 3 o 4 días por semana, de 10 a 15 minutos. No avanzas por calendario: pasas a la siguiente fase cuando cumples sus criterios de la <a href="#/ruta">ruta</a>.</p>
 ${callout("Cómo usarlo","Si una semana se te atasca, repítela y simplifica. Si vas sobrado, sube un poco (más lentitud, un movimiento más), sin saltarte la seguridad.","gold")}
 <div class="tw"><table><tr><th></th><th>Semana</th><th>Fase</th><th>Foco</th></tr>${rows}</table></div>
 <div class="callout violet"><b class="t">Antes de empezar</b>Mide la línea de base del experimento (silla 30 s, equilibrio, pulso) en la semana 0. Ver <a href="#/diario">Diario</a>.</div>`};

/* ---- sesión con cronómetro ---- */
let T=null;
P.sesion=()=>`<div class="crumb">Practicar</div><h1>Sesión de hoy</h1><p class="lead">Elige una rutina. Te guío paso a paso con el tiempo de cada bloque y, si quieres, con una luz que marca el ritmo de respiración.</p>
 ${Q.guiaGrupo("Respiración y postura","Para ver cómo se hace antes de empezar: respiración guiada y postura de pie.")}
 ${callout("Antes","Pregúntate: ¿cómo estoy hoy y cuánto tiempo tengo? Si estás cansado o con molestias, haz la versión de 3 o 5 minutos o descansa.","gold")}
 <div class="grid">${RUTINAS.map(r=>`<div class="card"><h3>${r.n}</h3><p><small>${r.ap}</small></p><ol style="font-size:.88rem">${r.pasos.map(p=>`<li>${p.t} <small>(${fmt(p.s)})</small></li>`).join("")}</ol><button class="btn primary" data-rut="${r.id}">Empezar</button></div>`).join("")}</div>
 <div id="runner"></div>
 <div class="callout warn"><b class="t">Seguridad</b>Sin forzar, sin retener el aire. Dolor agudo, mareo u opresión: para y consulta. Regla del 70 %.</div>`;
function runRut(id){const r=RUTINAS.find(x=>x.id===id);let i=0,left=r.pasos[0].s,paused=false,pace=true;if(T)clearInterval(T);
 const el=$("#runner");
 const draw=()=>{const st=r.pasos[i];el.innerHTML=`<div class="card" style="text-align:center;margin-top:24px"><div class="kicker">${r.n} · paso ${i+1} de ${r.pasos.length}</div><h2 style="margin:.3em 0">${st.t}</h2><div class="stat" id="cd">${fmt(left)}</div>
 <div id="pacer" style="width:150px;height:150px;margin:18px auto;border-radius:50%;background:radial-gradient(circle,var(--jade),transparent 70%);opacity:${pace?1:0};transition:transform 4s ease-in-out;transform:scale(.6)"></div><p id="pt" style="color:var(--tx3)">${pace?"Inhala…":""}</p>
 <div class="cta" style="justify-content:center"><button class="btn" id="rp">${paused?"Seguir":"Pausa"}</button><button class="btn" id="rn">Siguiente ▶</button><button class="btn" id="rb">Luz de respiración: ${pace?"sí":"no"}</button><button class="btn" id="rs">Terminar</button></div></div>`;
  $("#rp").onclick=()=>{paused=!paused;draw()};$("#rn").onclick=next;$("#rs").onclick=()=>{clearInterval(T);el.innerHTML=""};$("#rb").onclick=()=>{pace=!pace;draw()};};
 const next=()=>{i++;if(i>=r.pasos.length){clearInterval(T);const s=S();s.sesiones=(s.sesiones||0)+1;Q.save();Q.addXP(25);el.innerHTML=`<div class="card" style="text-align:center;margin-top:24px"><h2>Sesión terminada · +25 XP</h2><p>Apunta en el diario qué has notado, qué te ha costado y si ha habido molestias.</p><a class="btn primary" href="#/diario">Ir al diario</a></div>`;return}left=r.pasos[i].s;draw()};
 let tick=0;draw();
 T=setInterval(()=>{if(paused||!$("#cd")){if(!$("#cd")&&!$("#runner .card"))clearInterval(T);return}left--;tick++;if(left<=0){next();return}$("#cd").textContent=fmt(left);
  const ph=tick%10;const pc=$("#pacer"),pt=$("#pt");if(pc&&pace){if(ph===0){pc.style.transition="transform 4s ease-in-out";pc.style.transform="scale(1)";pt.textContent="Inhala…"}else if(ph===4){pc.style.transition="transform 6s ease-in-out";pc.style.transform="scale(.6)";pt.textContent="Exhala despacio…"}}},1000);
}
Q.hooks.push(()=>{
 $$("[data-rut]").forEach(b=>b.onclick=()=>{runRut(b.dataset.rut);$("#runner").scrollIntoView({behavior:"smooth"})});
 $$("[data-sem]").forEach(c=>c.onchange=()=>{const s=S();s.semanas=s.semanas||{};s.semanas[c.dataset.sem]=c.checked;Q.save()});
 $$("[data-leida]").forEach(c=>c.onchange=()=>{const s=S();s.leidas=s.leidas||{};if(c.checked){if(!s.leidas[c.dataset.leida])Q.addXP(10);s.leidas[c.dataset.leida]=1}else delete s.leidas[c.dataset.leida];Q.save()});
});

/* ---- mini-lecciones ---- */
P.lecciones=()=>{const L=S().leidas||{};return `<div class="crumb">Entender</div><h1>Diez mini-lecciones</h1><p class="lead">Teoría en tres minutos, con una prueba de un minuto para sentirla en el cuerpo. ${Object.keys(L).length} de ${LECCIONES.length} leídas.</p>
 ${LECCIONES.map((l,i)=>`<details ${i===0?"open":""}><summary><b>${i+1}. ${l.t}</b> ${tag(l.tag)}</summary><p style="font-size:1.05rem;color:var(--tx2)"><i>${l.idea}</i></p>${l.txt.map(x=>`<p>${x}</p>`).join("")}<div class="callout"><b class="t">Prueba de un minuto</b>${l.prueba}</div><label class="chk"><input type="checkbox" data-leida="${i}" ${L[i]?"checked":""}><span>Leída (+10 XP)</span></label></details>`).join("")}`};

/* ---- quiz ---- */
let QZ=null;
P.quiz=()=>{const temas=["Todos",...new Set(QUIZ.map(q=>q.tema))];
 return `<div class="crumb">Jugar</div><h1>Quiz por temas</h1><p class="lead">Diez preguntas al azar. Cada acierto da 10 XP. Mejor resultado: <b>${S().quizBest||0}/10</b>.</p>
 <div class="chips">${temas.map(t=>`<span class="chip" data-qt="${t}">${t}</span>`).join("")}</div><div id="qbox"></div>`};
function qStart(tema){const pool=shuffle(QUIZ.filter(q=>tema==="Todos"||q.tema===tema)).slice(0,10);QZ={pool,i:0,ok:0};qShow()}
function qShow(){const b=$("#qbox");if(QZ.i>=QZ.pool.length){const s=S();if(QZ.ok>(s.quizBest||0))s.quizBest=QZ.ok;Q.save();b.innerHTML=`<div class="card" style="text-align:center"><h2>${QZ.ok} de ${QZ.pool.length}</h2><p>${QZ.ok>=QZ.pool.length*.8?"Excelente criterio.":"Repasa las explicaciones y vuelve a intentarlo."}</p></div>`;return}
 const q=QZ.pool[QZ.i];const idx=shuffle(q.o.map((_,k)=>k));
 b.innerHTML=`<div class="card"><div class="kicker">${q.tema} · ${QZ.i+1}/${QZ.pool.length}</div><h3>${q.q}</h3>${idx.map(k=>`<button class="btn" style="display:block;width:100%;text-align:left;margin:8px 0;border-radius:12px" data-opt="${k}">${q.o[k]}</button>`).join("")}<div id="qfb"></div></div>`;
 $$("[data-opt]").forEach(o=>o.onclick=()=>{const ok=+o.dataset.opt===q.a;if(ok){QZ.ok++;Q.addXP(10)}$$("[data-opt]").forEach(x=>{x.disabled=true;if(+x.dataset.opt===q.a)x.style.borderColor="var(--jade)";else if(x===o)x.style.borderColor="var(--verm)"});
  $("#qfb").innerHTML=`<div class="callout ${ok?"":"warn"}"><b class="t">${ok?"¡Correcto! +10 XP":"No exactamente"}</b>${q.e} ${q.t?tag(q.t):""}</div><button class="btn primary" id="qn">${QZ.i+1>=QZ.pool.length?"Ver resultado":"Siguiente"}</button>`;$("#qn").onclick=()=>{QZ.i++;qShow()}})}
Q.hooks.push(()=>{$$("[data-qt]").forEach(c=>c.onclick=()=>qStart(c.dataset.qt))});

/* ---- mitos ---- */
let MT=null;
const VER={inv:["Respaldado por investigación","inv"],trad:["Enseñanza tradicional","trad"],no:["No demostrado o falso","no"]};
P.mitos=()=>`<div class="crumb">Jugar</div><h1>¿Mito o realidad?</h1><p class="lead">Te doy una afirmación; tú decides en qué casilla va. Es el entrenamiento central del curso: separar investigación, tradición y humo. Mejor ronda: <b>${S().mitosBest||0}/${MITOS.length}</b>.</p><div class="cta"><button class="btn primary" id="mstart">Empezar ronda</button></div><div id="mbox"></div>`;
function mShow(){const b=$("#mbox");if(MT.i>=MT.pool.length){const s=S();if(MT.ok>(s.mitosBest||0))s.mitosBest=MT.ok;Q.save();b.innerHTML=`<div class="card" style="text-align:center"><h2>${MT.ok} de ${MT.pool.length}</h2></div>`;return}
 const m=MT.pool[MT.i];b.innerHTML=`<div class="card"><div class="kicker">${MT.i+1}/${MT.pool.length}</div><h3 style="font-size:1.3rem">«${m.s}»</h3><div class="cta">${Object.keys(VER).map(k=>`<button class="btn" data-mv="${k}">${VER[k][0]}</button>`).join("")}</div><div id="mfb"></div></div>`;
 $$("[data-mv]").forEach(x=>x.onclick=()=>{const ok=x.dataset.mv===m.v;if(ok){MT.ok++;Q.addXP(5)}$$("[data-mv]").forEach(y=>y.disabled=true);$("#mfb").innerHTML=`<div class="callout ${ok?"":"warn"}"><b class="t">${ok?"Correcto +5 XP":"Respuesta: "+VER[m.v][0]}</b>${m.e}</div><button class="btn primary" id="mn">${MT.i+1>=MT.pool.length?"Terminar":"Siguiente"}</button>`;$("#mn").onclick=()=>{MT.i++;mShow()}})}
Q.hooks.push(()=>{const b=$("#mstart");if(b)b.onclick=()=>{MT={pool:shuffle(MITOS),i:0,ok:0};mShow()}});

/* ---- logros ---- */
P.logros=()=>{const s=S(),sc=Q.score(),xp=Q.xpTotal();
 return `<div class="crumb">Jugar</div><h1>Logros y XP</h1><p class="lead">Ganas XP al practicar, escribir el diario, marcar criterios y jugar. Nada de esto mide tu «energía»: mide tu constancia y tu criterio.</p>
 <div class="card" style="display:flex;gap:28px;align-items:center;flex-wrap:wrap"><div><div class="stat grad">⚡ ${xp}</div><small>XP total</small></div><div><div class="stat">${sc}<small style="font-size:1rem">/80</small></div><small>puntos de ruta</small></div><div><div class="stat">${s.sesiones||0}</div><small>sesiones con cronómetro</small></div></div>
 <div class="grid">${LOGROS.map(l=>{const ok=l.f(s,sc);return `<div class="card" style="opacity:${ok?1:.45}"><div style="font-size:2.2rem">${l.i}</div><h3>${l.n}</h3><p>${l.d}</p>${ok?tag("inv").replace("Respaldado por investigación","Conseguido"):"<small>Pendiente</small>"}</div>`}).join("")}</div>`};

/* arreglo menor: el logro usa clase t-inv como color; ya está */
})();

/* ================= App: racha, sesión del día, instalación, copia ================= */
(function(){
const Q=window.QG,P=Q.PAGES,tag=Q.tag,callout=Q.callout,$=Q.$,$$=Q.$$,S=()=>Q.S;
const ymd=d=>{const x=new Date(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const standalone=()=>navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function days(){const s=S();const set=new Set((s.diary||[]).map(d=>d.fecha).filter(Boolean));(s.sesLog||[]).forEach(d=>set.add(d));return set}
function streak(){const set=days();let d=new Date(),n=0;if(!set.has(ymd(d)))d.setDate(d.getDate()-1);while(set.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
function semanaN(){const set=[...days()].sort();if(!set.length)return 0;const now=Date.now();return set.filter(x=>now-new Date(x+"T12:00:00").getTime()<7*864e5).length}
function sugerencia(){const c=S().checks||{};
 if(!c.bdj1)return RUTINAS.find(r=>r.id==="r10");
 if(!c.bdj3)return RUTINAS.find(r=>r.id==="r15");
 if(!c.yjj1&&c.bdj3&&(c.cue2))return RUTINAS.find(r=>r.id==="y10");
 return RUTINAS.find(r=>r.id==="r15")}
Q.streak=streak;
// registrar fecha de sesión al terminar el cronómetro
const _add=Q.addXP;Q.addXP=function(n){_add(n);if(n===25){const s=S();s.sesLog=s.sesLog||[];const t=ymd(Date.now());if(!s.sesLog.includes(t)){s.sesLog.push(t);Q.save()}}};

const _home=P.home;
P.home=()=>{let h=_home();const r=sugerencia(),st=streak();const s=S();
 const hacerCopia=(s.diary.length||Object.keys(s.checks).length)&&(!s.lastBackup||Date.now()-s.lastBackup>7*864e5);
 const ban=`<div class="banner"><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><div class="flame">${st>0?"🔥":"🌱"}</div><div style="flex:1;min-width:220px"><h3>${st>0?"Racha: "+st+(st===1?" día":" días"):"Empieza tu racha hoy"}</h3><p style="margin:0;color:var(--tx2)">Esta semana: ${semanaN()} ${semanaN()===1?"día":"días"} de práctica o diario. Meta razonable: 3 o 4.</p></div></div>
 <p style="margin:14px 0 6px"><b>Tu sesión de hoy:</b> ${r.n} <small style="color:var(--tx3)">(${r.ap})</small></p><div class="cta" style="margin-top:6px"><a class="btn primary" href="#/sesion" data-sugerida="${r.id}">Empezar ahora</a><a class="btn" href="#/diario">Abrir el diario</a></div>
 <p style="color:var(--tx3);font-size:.85rem;margin:10px 0 0">Si hoy estás cansado o con molestias, haz la pausa de 3 minutos o descansa.</p></div>
 ${hacerCopia?`<div class="callout gold"><b class="t">Copia de seguridad</b>Hace más de una semana de tu última copia. En el iPhone, los datos de la app están en el propio móvil: <a href="#/instalar">haz una copia ahora</a>.</div>`:""}
 ${(isIOS()&&!standalone())?`<div class="callout violet"><b class="t">Instálala como app</b>Estás en Safari: <a href="#/instalar">mira cómo añadirla a la pantalla de inicio</a>.</div>`:""}`;
 return h.replace("</section>","</section>"+ban);
};

P.instalar=()=>{const s=S();const lb=s.lastBackup?new Date(s.lastBackup).toLocaleDateString("es-ES"):"nunca";
 return `<div class="crumb">Empezar</div><h1>Instalar en iPhone y copia de seguridad</h1>
 <p class="lead">Sin App Store: se añade a la pantalla de inicio desde Safari y funciona a pantalla completa, con su icono, y sin conexión (excepto los vídeos).</p>
 ${standalone()?callout("Ya estás usando la app","Estás en modo aplicación. Haz tu copia de seguridad de vez en cuando.",""):""}
 <h2>Pasos en iPhone (Safari)</h2>
 <div class="card"><ol>
  <li>Abre <b>esta misma página en Safari</b> (no en otro navegador: en iPhone, otros navegadores pueden no ofrecer «Añadir a pantalla de inicio» como app completa).</li>
  <li>Toca el botón <b>Compartir</b> (el cuadrado con la flecha hacia arriba) en la barra inferior.</li>
  <li>Desliza y toca <b>Añadir a pantalla de inicio</b>.</li>
  <li>Deja el nombre «Qigong 0→80» y toca <b>Añadir</b>.</li>
  <li>Abre la app desde su icono. Entra una vez con conexión para que se guarde todo; después funciona sin internet.</li></ol>
 <p><small>Los pasos exactos pueden variar según la versión de iOS. Si no ves la opción, mira en «Más» dentro del menú Compartir.</small></p></div>
 <div class="callout warn"><b class="t">Importante: tus datos</b>En iOS, la app instalada guarda sus datos <b>aparte de Safari</b>: lo que anotaste en Safari no aparece en la app. Haz la copia en Safari y restáurala en la app antes de empezar. Además, si borras la app o iOS limpia datos de webs que no usas, el diario puede perderse: haz copia con regularidad.</div>
 <h2>Copia de seguridad (última: ${lb})</h2>
 <div class="card"><p>Tu progreso, diario, medidas y notas se guardan solo en este dispositivo.</p>
 <div class="cta"><button class="btn primary" id="bk-copy">Copiar copia al portapapeles</button><button class="btn" id="bk-file">Descargar archivo</button></div>
 <p style="margin-top:14px"><b>Restaurar:</b> pega aquí el texto de la copia (o elige el archivo en Diario → Importar).</p>
 <textarea id="bk-paste" placeholder="Pega aquí la copia…"></textarea><div class="cta"><button class="btn" id="bk-restore">Restaurar desde el texto</button></div>
 <p><small>Consejo: guarda la copia pegándola en Notas o enviándotela por correo. Es solo texto.</small></p></div>
 <h2>Qué funciona sin conexión</h2>
 <ul><li>Todo el curso, el cronómetro, el plan, el diario, el quiz y los mitos.</li><li>No funcionan sin internet: los vídeos de YouTube y los enlaces a estudios.</li></ul>
 <h2>Actualizaciones</h2><p>La app se actualiza sola cuando hay conexión: cierra y vuelve a abrir una o dos veces para ver los cambios.</p>`};

Q.hooks.push(()=>{
 const sv=()=>JSON.stringify(S());
 const c=$("#bk-copy");if(c)c.onclick=()=>{navigator.clipboard.writeText(sv()).then(()=>{S().lastBackup=Date.now();Q.save();alert("Copia copiada. Pégala en Notas o envíatela por correo.")},()=>prompt("Copia este texto:",sv()))};
 const f=$("#bk-file");if(f)f.onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([sv()],{type:"application/json"}));a.download="qigong-copia.json";a.click();S().lastBackup=Date.now();Q.save()};
 const r=$("#bk-restore");if(r)r.onclick=()=>{try{const o=JSON.parse($("#bk-paste").value);if(typeof o!=="object"||!o)throw 0;if(!confirm("Esto sustituye los datos actuales de este dispositivo. ¿Seguir?"))return;Object.assign(S(),o);Q.save();Q.route();alert("Restaurado.")}catch(e){alert("El texto no es una copia válida.")}};
 // tabbar
 $$(".tabbar a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===(location.hash||"#/")));
});
function tabbar(){const t=document.createElement("nav");t.className="tabbar";t.setAttribute("aria-label","Navegación rápida");
 t.innerHTML=`<a href="#/"><b>🏠</b>Inicio</a><a href="#/sesion"><b>⏱️</b>Sesión</a><a href="#/diario"><b>📓</b>Diario</a><a href="#/quiz"><b>🎯</b>Juego</a><a href="#" id="tb-more"><b>☰</b>Más</a>`;
 document.body.appendChild(t);$("#tb-more").onclick=e=>{e.preventDefault();$("nav.side").classList.toggle("open")}}
document.addEventListener("DOMContentLoaded",()=>{tabbar();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}});
})();
