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
