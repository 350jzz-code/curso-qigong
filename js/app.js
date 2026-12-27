(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY="qg_curso_v1";
let S={checks:{},diary:[],tareas:{},medidas:[],videoEval:{},misVideos:[],theme:"dark"};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TAGS={inv:["Respaldado por investigación","t-inv"],trad:["Enseñanza tradicional","t-trad"],no:["No demostrado","t-no"],mine:["Inferencia mía","t-mine"],seg:["Seguridad","t-seg"]};
const tag=k=>`<span class="tag ${TAGS[k][1]}">${TAGS[k][0]}</span>`;

/* ---------- puntuación ---------- */
const MAXP=80;
function score(){let s=0;PILARES.forEach(p=>p.items.forEach(i=>{if(S.checks[i.id])s+=i.p}));return s}
function pilarScore(p){return p.items.reduce((a,i)=>a+(S.checks[i.id]?i.p:0),0)}
function nivel(s){let n=NIVELES[0];NIVELES.forEach(x=>{if(s>=x.min)n=x});return n}

/* ---------- piezas reutilizables ---------- */
const BDJ_IMG={1:"b/b9",2:"1/17",3:"2/2b",4:"8/85",5:"2/2c",6:"6/64",7:"6/61",8:"b/b5"};
function bdjPhoto(n,label){
  const f="BaDuanJin_"+n+".jpg";
  return `<figure><img src="https://upload.wikimedia.org/wikipedia/commons/${BDJ_IMG[n]}/${f}" alt="${esc(label)}" loading="lazy" referrerpolicy="no-referrer"><figcaption>${esc(label)}. Foto orientativa de un momento de la pieza. © Alexander Callegari, <a href="https://creativecommons.org/licenses/by-sa/3.0/de/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0 DE</a>, vía <a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">Wikimedia Commons</a>.</figcaption></figure>`;
}
function photoSlot(path,label){
  return `<figure><img src="${path}" alt="${esc(label)}" loading="lazy" onerror="this.parentNode.innerHTML='<div class=slot><div><b>Foto pendiente</b><br>${esc(label)}<br><small>Sube el archivo a <code>${path}</code> y aparecerá aquí.</small></div></div>'"><figcaption>${esc(label)}</figcaption></figure>`;
}
function vidEmbed(id,title){
  return `<div class="vid" data-vid="${id}"><button type="button" aria-label="Reproducir ${esc(title)}"><div><span>▶</span><small>${esc(title)}</small><small>Se carga desde YouTube al pulsar</small></div></button></div>`;
}
function myVideoBlock(key){
  const list=(S.misVideos||[]).filter(v=>v.k===key);
  const rows=list.map((v,i)=>`<li><a href="${esc(v.u)}" target="_blank" rel="noopener">${esc(v.t||v.u)}</a> <button class="btn" data-delvid="${S.misVideos.indexOf(v)}">quitar</button></li>`).join("");
  return `<div class="card"><h3>🎥 Mis vídeos para este tema</h3><ul>${rows||"<li><small>Aún no hay ninguno. Pega un enlace y se guarda en tu navegador.</small></li>"}</ul>
  <div style="display:grid;gap:8px;grid-template-columns:1fr 1fr auto"><input type="url" placeholder="https://… (YouTube, Vimeo…)" id="mv-u-${key}"><input type="text" placeholder="Título o nota" id="mv-t-${key}"><button class="btn primary" data-addvid="${key}">Añadir</button></div></div>`;
}
const YT=(id,t)=>"https://www.youtube.com/watch?v="+id+(t?"&t="+t+"s":"");
const YJJ_T={1:436,2:452,3:473,4:496,5:534,6:612,7:688,8:827,9:906,10:970,11:1029,12:1108};
const BDJ_T={1:43,2:138,3:230,4:299,5:369,6:464,7:599,8:653};
function guiaBdj(n,es){
  const t=BDJ_T[n];
  const es_v=(VIDEOS||[]).filter(v=>v.g==="Baduanjin"&&v.idioma==="ES");
  return `<div class="card"><h3>🎬 Cómo se hace, en vídeo</h3>
  <p><a href="${YT("rSzpTLQap0o",t)}" target="_blank" rel="noopener"><b>Pieza ${n} en la demostración de Faye Yip (versión estándar CHQA)</b></a> — abre el vídeo justo donde empieza esta pieza (min ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}). Está en inglés, con el nombre de la pieza en pantalla; sirve para ver el movimiento completo y su ritmo.</p>
  <p>En español, rutinas completas (no he anotado en qué minuto está cada pieza; ve a la pieza ${n}, «${esc(es)}»):</p>
  <ul>${es_v.map(v=>`<li><a href="${YT(v.id)}" target="_blank" rel="noopener">${esc(v.t)}</a> <small>· ${esc(v.c)}</small></li>`).join("")}</ul>
  <p><small>Los minutos de la demostración de Faye Yip son los capítulos que marca el propio vídeo. Compara siempre con la descripción del movimiento de arriba: un vídeo puede mostrar una versión distinta. Mírate grabado, no puedo ver tu postura.</small></p></div>`;
}
function guiaGrupo(g,aviso){
  const L=(VIDEOS||[]).filter(v=>v.g===g);
  return `<div class="card"><h3>🎬 Vídeos para ver cómo se hace</h3><ul>${L.map(v=>`<li><a href="${YT(v.id)}" target="_blank" rel="noopener">${esc(v.t)}</a> <small>· ${esc(v.c)} · ${v.idioma}. ${esc(v.nota)}</small></li>`).join("")}</ul>${aviso?`<p><small>${aviso}</small></p>`:""}</div>`;
}
const callout=(t,b,k="")=>`<div class="callout ${k}"><b class="t">${t}</b>${b}</div>`;
const AVISO=callout("Seguridad","Movimiento suave, sin forzar y sin retener la respiración. Dolor agudo, mareo, opresión en el pecho o una molestia que persiste: para y consulta a un profesional sanitario. No puedo ver tu postura: grábate o acude a un profesor presencial.","warn");

/* ---------- páginas ---------- */
const PAGES={};
const NAV=[
 ["Empezar",[["#/","Inicio","🏠"],["#/ruta","Ruta 0→80","🧭"],["#/plan","Plan de 16 semanas","🗓️"],["#/seguridad","Seguridad","🛡️"],["#/instalar","Instalar en iPhone y copia","📲"]]],
 ["Practicar",[["#/sesion","Sesión de hoy (cronómetro)","⏱️"],["#/baduanjin","Baduanjin · 8 piezas","🌀"],["#/yijinjing","Yijinjing · 12 formas","🐉"],["#/diario","Diario y experimento","📓"]]],
 ["Entender",[["#/lecciones","Diez mini-lecciones","💡"],["#/fundamentos","Qi, dantian y meridianos","☯️"],["#/mapa","Mapa: chakras, flujos, cuerpo","🧬"],["#/cuerpo","Cuerpo y fascias","🦴"],["#/respiracion","Respiración y presencia","🌬️"]]],
 ["Jugar",[["#/quiz","Quiz por temas","🎯"],["#/mitos","¿Mito o realidad?","⚖️"],["#/logros","Logros y XP","🏆"]]],
 ["Contrastar",[["#/evidencia","Evidencia","🔬"],["#/investigar","Por investigar","🔎"],["#/videos","Vídeos y fotos","🎬"],["#/glosario","Glosario","📖"],["#/fuentes","Fuentes","📚"]]]
];

PAGES.home=()=>{
 const s=score(),n=nivel(s);
 return `<section class="hero"><canvas id="qi"></canvas><div class="zh" aria-hidden="true">氣功</div>
 <div class="in"><div class="kicker">Qigong · Artes internas · Curso personal</div>
 <h1>De <span class="grad">0</span> a <span class="grad">80</span>.<br>Mueve el cuerpo. Entiende por qué.</h1>
 <p class="lead">Un curso práctico y honesto: aprendes Baduanjin y Yijinjing, descubres qué dice la tradición del qi, los dantian y los chakras, y separas lo que está respaldado por investigación de lo que no. No para enseñar: para <b>conocerlo desde dentro</b> y aplicarlo en ti.</p>
 <div class="cta"><a class="btn primary" href="#/empieza" style="padding:12px 24px;font-size:1rem">Empieza aquí</a><a class="btn" href="#/ruta" style="padding:12px 24px;font-size:1rem">Ver la ruta 0→80</a></div>
 <p style="margin-top:28px;color:var(--tx3)">Ahora estás en <b style="color:var(--jade)">${s}/80</b> · nivel <b>${n.nombre}</b></p></div></section>
 <div class="grid">
  <div class="tile"><div class="big">8+12</div><p>ejercicios guiados: las 8 piezas del Baduanjin y las 12 formas del Yijinjing, con errores frecuentes y adaptaciones.</p></div>
  <div class="tile"><div class="big">3 etiquetas</div><p>cada afirmación dice si es investigación, tradición o no demostrada. Nada de «porque lo dice el maestro».</p></div>
  <div class="tile"><div class="big">n = 1</div><p>un experimento de 8 semanas contigo mismo para saber qué te cambia de verdad, con tus propios datos.</p></div>
 </div>
 <h2>Cómo leer los colores</h2>
 <div class="card"><p>${tag("inv")} Hay estudios publicados. Aun así, digo cuántos y qué límites tienen.</p><p>${tag("trad")} Es el marco de la tradición (qi, meridianos, dantian). Lo explico como lo cuenta la tradición, sin darlo por cierto.</p><p>${tag("no")} No hay pruebas o hay motivos para dudar.</p><p>${tag("mine")} Mi propia lectura o inferencia al relacionar fuentes: sirve de mapa, no de hecho.</p><p>${tag("seg")} Aviso de seguridad.</p></div>
 <h2>Por dónde seguir</h2>
 <div class="grid">
  <a class="tile" href="https://350jzz-code.github.io/raices-del-aliento/"><b>🌳 Raíces del Aliento</b><p>La versión para jóvenes: una historia con capítulos, ejercicios que eliges y una caja para escribir cómo te sientes hoy.</p></a>
  <a class="tile" href="#/ruta"><b>🧭 Ruta 0→80</b><p>Siete pilares con criterios que marcas tú. Sin calendario: avanzas cuando cumples.</p></a>
  <a class="tile" href="#/mapa"><b>🧬 Mapa del cuerpo</b><p>Chakras, dantian, flujos de qi y movimientos relacionados en un cuerpo interactivo.</p></a>
  <a class="tile" href="#/evidencia"><b>🔬 Evidencia</b><p>Seis revisiones leídas y qué no se sostiene todavía.</p></a>
  <a class="tile" href="#/investigar"><b>🔎 Por investigar</b><p>Tabla de cosas por mirar, aprender o evaluar antes y durante el curso.</p></a>
  <a class="tile" href="#/videos"><b>🎬 Vídeos y fotos</b><p>21 vídeos comprobados (existen y coinciden con su título) y huecos para tus fotos.</p></a>
  <a class="tile" href="#/sesion"><b>⏱️ Sesión de hoy</b><p>Elige 5, 10 o 20 minutos: cronómetro guiado y respiración con ritmo.</p></a>
  <a class="tile" href="#/quiz"><b>🎯 Quiz y mitos</b><p>Juega para aprender a separar investigación, tradición y humo. Ganas XP.</p></a>
  <a class="tile" href="#/lecciones"><b>💡 Diez mini-lecciones</b><p>Teoría en tres minutos, con historias y una prueba de un minuto.</p></a>
  <a class="tile" href="#/diario"><b>📓 Diario</b><p>Entradas que exportas al formato del archivo <code>curso_qigong.md</code>.</p></a>
 </div>
 ${AVISO}`;
};

PAGES.ruta=()=>{
 const s=score(),n=nivel(s);
 const fases=FASES.map(f=>`<tr><td><b>${f.id}. ${f.nombre}</b><br><small>${f.sem}</small></td><td>${f.obj}</td><td>${f.paso}</td></tr>`).join("");
 const pil=PILARES.map(p=>`<div class="pillar"><h3>${p.icon} ${p.nombre}<span>${pilarScore(p)}/${p.pts}</span></h3><div class="bar"><i style="width:${pilarScore(p)/p.pts*100}%"></i></div>
 ${p.items.map(i=>`<label class="chk"><input type="checkbox" data-chk="${i.id}" ${S.checks[i.id]?"checked":""}><span>${i.t} <b style="color:var(--gold)">+${i.p}</b>${i.s?`<small>${i.s}</small>`:""}</span></label>`).join("")}</div>`).join("");
 return `<div class="crumb">Empezar</div><h1>Ruta <span class="grad">0 → 80</span></h1>
 <p class="lead">El 80 no es «ser maestro»: es <b>conocer con criterio y practicar con calidad</b>. Se alcanza cuando cumples los criterios de siete pilares, no cuando pasa el tiempo.</p>
 <div class="card" style="display:flex;gap:26px;align-items:center;flex-wrap:wrap"><div class="ring" style="--p:${s/MAXP*100}"><div><span><b>${s}</b><small>de 80</small></span></div></div>
 <div style="flex:1;min-width:240px"><h3 style="margin:0">Nivel: ${n.nombre}</h3><p>${n.txt}</p><div class="bar"><i style="width:${s/MAXP*100}%"></i></div>
 <div class="chips">${NIVELES.map(x=>`<span class="chip ${s>=x.min?"on":""}">${x.min}+ ${x.nombre}</span>`).join("")}</div></div></div>
 ${callout("Si te atascas o vas sobrado","Si te atascas, simplifica (menos repeticiones, menos rango, solo la parte que domines). Si vas sobrado, sube un poco: más repeticiones, más lentitud o una pieza nueva. No avances por calendario.","gold")}
 <h2>Los siete pilares</h2><div class="pillars">${pil}</div>
 <h2>Las fases de práctica</h2>
 <div class="tw"><table><tr><th>Fase</th><th>Qué haces</th><th>Para avanzar</th></tr>${fases}</table></div>
 <div class="callout violet"><b class="t">Más allá del 80</b>Profesor presencial, tai chi (el libro de Wayne tiene un programa de 12 semanas), trabajo con compañero y nei gong con profesor. Lo decides tú al final de la Fase 4.</div>
 ${AVISO}`;
};

PAGES.seguridad=()=>`<div class="crumb">Empezar</div><h1>Seguridad</h1><p class="lead">Lo primero. Si algo de aquí choca con lo que lees en un vídeo, manda esto.</p>
 ${AVISO}
 <h2>Para y consulta si aparece</h2>
 <div class="card"><ul><li>Dolor agudo, en una articulación o en la espalda.</li><li>Mareo, visión borrosa o sensación de desmayo.</li><li>Opresión en el pecho, palpitaciones raras o falta de aire.</li><li>Una molestia que persiste más de un par de días.</li><li>Ansiedad intensa, despersonalización o ideas extrañas tras practicar.</li></ul>
 <p>Después de parar: respira natural, siéntate y, si no se pasa, consulta a un profesional sanitario. No es «limpieza», no es «el qi moviéndose»: no lo interpretes sin criterio médico.</p></div>
 <h2>Reglas de práctica</h2>
 <div class="grid"><div class="card"><h3>Sin forzar</h3><p>Regla del 70 %: nunca al máximo de rango ni de esfuerzo. «Si hay dolor, no hay ganancia» (Cohen).</p></div>
 <div class="card"><h3>Sin retener</h3><p>Nunca retengas el aire, ni en las pausas. Si dudas, respira natural.</p></div>
 <div class="card"><h3>Rodillas y cuello</h3><p>Rodillas sobre la línea de los pies y sin pasar de los dedos. Giros de cabeza hasta lo cómodo. Pliega desde la ingle.</p></div>
 <div class="card"><h3>Mandíbula suelta</h3><p>Algunos textos piden apretar los dientes. No lo hagas.</p></div></div>
 <h2>Qué dice la tradición sobre desviaciones</h2>
 <div class="card">${tag("trad")} Mitchell y Yang describen «desviaciones» (cefaleas, mareos, trastornos) atribuidas a forzar la concentración, retener el aliento, imaginar en exceso o practicar sin profesor. Son relatos de autores concretos, sin datos.
 <p>${tag("inv")} Hay un dato verificable: la «reacción psicótica de qi gong» figuró en el glosario de síndromes culturales del DSM-IV (1994), vinculada a prácticas excesivas. Se desaconseja la práctica intensiva con visualización o retención del aire.</p></div>
 <div class="callout warn"><b class="t">Respiración y trabajo tipo Grof</b>${tag("mine")} Si haces respiración acelerada o trabajo con estados intensos, no lo mezcles en la misma sesión con qigong ni uses el qigong para «profundizar» ese estado. En qigong la respiración es natural y suave. Si notas mareo, hormigueo marcado o malestar emocional intenso, para. Criterio de prudencia, no una cita; coméntalo con quien te acompañe en ese trabajo.</div>
 <h2>Quién debe consultar antes</h2>
 <p>${tag("trad")} Mitchell cita menores de 18, embarazo, enfermedad mental crónica, consumo de sustancias y cardiopatías graves como casos para extremar la precaución en nei gong profundo. No es evidencia clínica, pero encaja con la prudencia general: ante cualquier duda de salud, pregunta a tu médico.</p>
 <h2>Qué hacer con vídeos y maestros</h2><p>Desconfía de quien prometa curar enfermedades, cobre por «secretos» o diga que sin él corres peligro. Usa la <a href="#/videos">lista de criterios</a>.</p>`;

PAGES.fundamentos=()=>`<div class="crumb">Entender</div><h1>Qi, dantian y meridianos</h1>
 <p class="lead">El marco de la tradición china, contado con respeto y con las etiquetas puestas.</p>
 <div class="callout"><b class="t">La idea</b>Qigong significa «trabajo del qi». ${tag("trad")} En el marco chino, el qi es la energía-aliento que anima el cuerpo, y la práctica busca regular cuerpo, respiración y mente. ${tag("no")} No existe una medición que identifique el qi como sustancia física. Lo que sí podemos medir son los efectos del movimiento lento y la respiración tranquila.</div>
 <h2>Los tres tesoros</h2><div class="grid">${TRES_TESOROS.map(t=>`<div class="card"><h3>${t.n} <small style="color:var(--tx3)">${t.t}</small></h3><p>${t.d}</p></div>`).join("")}</div>
 <p>${tag("trad")}</p>
 <h2>Los tres dantian</h2>
 <div class="grid">${DANTIAN.map(d=>`<div class="card"><h3>${d.nom}</h3><p><small>${d.zona}</small></p><p>${d.txt}</p></div>`).join("")}</div>
 <p>${tag("trad")} Para ti, ahora, el inferior: unos 5 cm bajo el ombligo y hacia dentro (referencia de la CHQA). No fuerces ninguna sensación.</p>
 <h2>Meridianos y canales</h2>
 <div class="card"><p>${tag("trad")} Doce canales principales y ocho extraordinarios, entre ellos Du (espalda) y Ren (frente), por donde circularía el qi. Los puntos de acupuntura marcan lugares de acceso.</p>
 <p>${tag("no")} No se ha identificado una estructura anatómica propia de los meridianos. Myers los discute como hipótesis ligada a la fascia, sin conclusión; el apartado de medicina asiática de su libro califica la correspondencia como aproximada.</p>
 <p>${tag("mine")} En este curso los usamos para entender el vocabulario de los libros, no para tratar nada.</p></div>
 <h2>Historia: lo que se sabe y lo que es leyenda</h2>
 <div class="card"><ul>
 <li>${tag("inv")} Láminas de ejercicios de «daoyin» de una tumba Han en Changsha (años 70 del s. XX) muestran posturas parecidas a algunas del Baduanjin. Es un dato histórico, no prueba de eficacia.</li>
 <li>${tag("trad")} El Baduanjin se atribuye a la dinastía Song (siglo XII); el propio manual de la CHQA reconoce «gran controversia» sobre quién y cuándo lo inventó.</li>
 <li>${tag("no")} La leyenda de que Bodhidharma creó el Yijinjing: el manual de la CHQA dice que «se cree ampliamente»; Mitchell la considera poco más que un cuento. La primera descripción de las 12 rutinas modernas es de 1858 (Pan Wei, dinastía Qing).</li>
 <li>${tag("trad")} Mitchell dice que el Yijinjing original es un conjunto de principios y no de ejercicios; la versión CHQA sería una versión moderna estandarizada.</li></ul></div>
 <h2>Qigong frente a nei gong</h2>
 <p>${tag("trad")} Para Mitchell, qigong es el conjunto de ejercicios y nei gong es un proceso de cambio interno de ocho etapas, que empieza por acondicionar el cuerpo físico. Todo lo posterior a esa primera etapa se recomienda con profesor presencial.</p>
 ${AVISO}`;

PAGES.mapa=()=>{
 const flujos=FLUJOS.map(f=>`<div class="card"><h3>${f.n}</h3><p>${f.d}</p>${tag(f.tag)}</div>`).join("");
 const cor=BDJ.map(m=>`<tr><td><a href="#/baduanjin/${m.n}"><b>${m.n}. ${m.es}</b></a></td><td>${m.zona}</td><td>${m.dantian}</td><td>${m.linea.replace("Mapa de atención (inferencia mía, no demostrado): ","").replace("Mapa de atención (inferencia mía): ","")}</td></tr>`).join("");
 const ch=CHAKRAS.map(c=>`<tr><td><span style="color:${c.col}">●</span> <b>${c.nom}</b><br><small>${c.es}</small></td><td>${c.zona}</td><td>${c.dant}</td><td>${c.mov}</td></tr>`).join("");
 return `<div class="crumb">Entender</div><h1>Mapa: chakras, flujos y cuerpo</h1>
 <p class="lead">Cómo se relacionan los marcos entre sí y con los movimientos. Pulsa los nodos del cuerpo.</p>
 ${callout("Antes de empezar",CORRESP_AVISO,"warn")}
 <div class="chips" id="layers"><span class="chip on" data-l="chk">Chakras</span><span class="chip on" data-l="dan">Dantian</span><span class="chip on" data-l="flu">Flujos Du/Ren</span></div>
 <div class="body-wrap"><div>${bodySVG()}</div><div id="bpanel" class="card" style="margin:0"><h3>Elige un punto</h3><p>Verás qué dice la tradición, con qué se suele relacionar y qué movimientos del curso lo trabajan como mapa de atención.</p></div></div>
 <h2>Flujos de qi (según la tradición)</h2><div class="grid">${flujos}</div>
 <h2>Movimientos del Baduanjin y sus relaciones</h2>
 <div class="tw"><table><tr><th>Movimiento</th><th>Zona</th><th>Dantian ${tag("trad")}</th><th>Líneas de Myers ${tag("mine")}</th></tr>${cor}</table></div>
 <h2>Los siete chakras y su relación con dantian y movimientos</h2>
 <div class="tw"><table><tr><th>Chakra</th><th>Zona</th><th>Relación con dantian y puntos</th><th>Movimiento relacionado ${tag("mine")}</th></tr>${ch}</table></div>
 <h2>De dónde vienen los chakras</h2><div class="card"><ul>${HISTORIA_CHAKRA.map(x=>`<li>${x}</li>`).join("")}</ul><p><small>Fuente: resumen en <a href="https://en.wikipedia.org/wiki/Chakra" target="_blank" rel="noopener">Wikipedia</a>; la tarea de investigación incluye contrastarlo con Kurt Leland y con las fuentes primarias.</small></p></div>
 <h2>¿Cómo influye todo esto en mí?</h2>
 <div class="card"><p>${tag("inv")} Lo que sí podemos observar: el movimiento lento, la respiración tranquila y la atención al cuerpo modifican cosas medibles (variabilidad cardiaca, equilibrio, fuerza, sensación de calma). Ver <a href="#/evidencia">Evidencia</a>.</p>
 <p>${tag("trad")} Lo que cuenta la tradición (qi que sube y baja, centros que se abren) es un lenguaje para describir la experiencia interna.</p>
 <p>${tag("mine")} Tu mejor herramienta es el <a href="#/diario">experimento personal</a>: medir antes y después, anotar sensaciones y ver con tus datos qué te sirve.</p></div>`;
};
function bodySVG(){
 const ch=CHAKRAS.map(c=>`<g class="node" data-k="ch" data-id="${c.id}" style="color:${c.col}"><circle class="d" cx="150" cy="${c.y}" r="10" fill="${c.col}" opacity=".9"/><text x="172" y="${c.y+4}">${c.es}</text></g>`).join("");
 const dan=DANTIAN.map(d=>`<g class="node" data-k="dan" data-id="${d.id}" style="color:var(--gold)"><circle cx="150" cy="${d.y}" r="30" fill="none" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="3 4" opacity=".85"/><circle class="d" cx="150" cy="${d.y}" r="3" fill="var(--gold)"/><text x="40" y="${d.y+4}" style="fill:var(--gold)">${d.nom.replace("Dantian ","D. ")}</text></g>`).join("");
 return `<svg viewBox="0 0 300 600" role="img" aria-label="Cuerpo con centros de energía de la tradición">
 <path d="M150 170a38 38 0 1 0 .1 0Z M132 248v32c-30 8-58 18-62 40l-8 110 14 2 16-92 12-14v100c-4 40-10 90-12 130h22l18-120 18 120h22c-2-40-8-90-12-130V306l12 14 16 92 14-2-8-110c-4-22-32-32-62-40v-32" fill="none" stroke="var(--tx3)" stroke-width="1.5" opacity=".7"/>
 <g class="gflu"><path class="flow" d="M138 470V200" stroke="var(--sky)" stroke-width="2" fill="none"/><path class="flow" d="M162 200V470" stroke="var(--verm)" stroke-width="2" fill="none"/><text x="236" y="210" style="font:700 9px var(--sans);fill:var(--sky)">Du ↑ (espalda)</text><text x="236" y="450" style="font:700 9px var(--sans);fill:var(--verm)">Ren ↓ (frente)</text></g>
 <g class="gdan">${dan}</g><g class="gchk">${ch}</g></svg>`;
}

PAGES.baduanjin=(arg)=>{
 if(arg){const i=+arg,m=BDJ[i-1];if(m)return bdjDetail(m,i)}
 const lst=BDJ.map(m=>`<a class="tile" href="#/baduanjin/${m.n}"><div class="big">${m.n}</div><b>${m.es}</b><p><span class="rep">${m.reps}</span> · ${m.fase}</p><p>${m.idea}</p></a>`).join("");
 return `<div class="crumb">Practicar</div><h1>Baduanjin <small style="color:var(--tx3);font-weight:400">八段锦</small></h1>
 <p class="lead">Las ocho piezas del brocado, en la versión estandarizada de la Asociación China de Qigong para la Salud (CHQA, edición española de 2008). Una serie suave de pie, ideal para empezar.</p>
 <div class="callout"><b class="t">Cómo estudiar</b>Dos movimientos nuevos por sesión como máximo. Al principio, respiración natural y pocas repeticiones; sube las repeticiones del libro (6, 3, 3, 3, 3, 6, 3, 7) cuando estén seguras.</div>
 <div class="grid">${lst}</div>
 ${guiaGrupo("Baduanjin","Cada pieza tiene además un enlace al minuto exacto en la demostración de Faye Yip. Varias versiones difieren entre sí: no hay una única forma correcta.")}
 <h2>${BDJ_PREP.titulo}</h2><div class="card"><p><b>Preparación.</b> ${BDJ_PREP.prep}</p><p><b>Errores:</b> ${BDJ_PREP.errores.join("; ")}.</p><p><b>Cierre.</b> ${BDJ_PREP.cierre}</p></div>
 <div class="callout violet"><b class="t">Versiones distintas</b>La versión de Kenneth Cohen difiere de la CHQA (por ejemplo, su primera pieza añade elevarse sobre las puntas y apoyar las manos en la coronilla). No hay una única forma «correcta»; elige una y sé coherente. Mira que el vídeo que sigas coincida con tu libro.</div>
 ${AVISO}`;
};
function bdjDetail(m,i){
 const prev=BDJ[i-2],next=BDJ[i];
 return `<div class="crumb"><a href="#/baduanjin">Baduanjin</a> › Pieza ${m.n}</div>
 <h1>${m.n}. ${m.es}</h1><p style="color:var(--tx3);margin-top:-8px">${m.zh} · <span class="rep">${m.reps}</span> · ${m.fase} · Dantian ${m.dantian.toLowerCase()}</p>
 <p class="lead">${m.idea}</p>
 <div class="move"><div>
  <div class="card"><h3>Postura</h3><p>${m.postura}</p><h3>Recorrido</h3><p>${m.recorrido}</p><h3>Respiración</h3><p>${m.resp}</p></div>
  <div class="card"><h3>Errores frecuentes</h3><ul>${m.errores.map(e=>`<li>${e}</li>`).join("")}</ul></div>
  <div class="callout warn"><b class="t">Seguridad</b>${m.seguridad}</div>
  <div class="card"><h3>Qué hay detrás de este movimiento</h3><p>${tag("trad")} ${m.trad}</p><p>${tag("inv")} Sobre el Baduanjin en conjunto: las revisiones recogen mejoras posibles en equilibrio, fuerza y capacidad cardiorrespiratoria, con evidencia limitada (<a href="#/evidencia">ver</a>). No hay estudios que prueben efectos de un solo movimiento.</p><p>${tag("mine")} ${m.bio}</p><p>${tag("mine")} ${m.linea}</p></div>
 </div><div>
  ${bdjPhoto(m.n,"Pieza "+m.n+": "+m.es)}
  <div style="height:16px"></div>
  ${guiaBdj(m.n,m.es)}
  ${myVideoBlock("bdj"+m.n)}
  <div class="card"><h3>Mi nota</h3><textarea data-nota="bdj${m.n}" placeholder="Qué he notado, qué me cuesta…">${esc((S.notas||{})["bdj"+m.n]||"")}</textarea></div>
 </div></div>
 <div class="pager">${prev?`<a href="#/baduanjin/${prev.n}">← ${prev.n}. ${prev.es}</a>`:`<a href="#/baduanjin">← Todas las piezas</a>`}${next?`<a href="#/baduanjin/${next.n}">${next.n}. ${next.es} →</a>`:`<a href="#/yijinjing">Siguiente: Yijinjing →</a>`}</div>`;
}

PAGES.yijinjing=(arg)=>{
 const lst=YJJ.map(y=>`<details><summary><b>${y.n}. ${y.en}</b> <span class="rep">${y.nivel}</span></summary><p>${y.idea}</p><p><b>Clave:</b> ${y.clave}</p><p><b>Error frecuente:</b> ${y.error}</p><p>🎬 <a href="${YT("Ae2u4woPi6E",YJJ_T[y.n])}" target="_blank" rel="noopener">Ver esta forma en la demostración (min ${Math.floor(YJJ_T[y.n]/60)}:${String(YJJ_T[y.n]%60).padStart(2,"0")}, en inglés, con el nombre en pantalla)</a></p><p><small>Fotos y esquemas de esta forma: no hay una imagen con licencia libre que pueda mostrar aquí. Búscala en <a href="https://commons.wikimedia.org/w/index.php?search=Yijinjing&ns6=1" target="_blank" rel="noopener">Wikimedia Commons (Yijinjing)</a> o mira la forma en un vídeo de la sección de recursos.</small></p>${myVideoBlock("yjj"+y.n)}</details>`).join("");
 return `<div class="crumb">Practicar</div><h1>Yijinjing <small style="color:var(--tx3);font-weight:400">易筋经</small></h1>
 <p class="lead">Las 12 rutinas estandarizadas por la CHQA. Movimientos amplios y suaves con torsión, flexión y extensión de la columna con la cintura como eje.</p>
 ${callout("Cuándo llegar aquí","Fase 4 (semanas 9 a 16 como referencia): empieza cuando la forma completa del Baduanjin sea fluida. Dos formas cada una o dos semanas.","gold")}
 <div class="callout violet"><b class="t">Una polémica que conviene conocer</b>${tag("trad")} Mitchell sostiene que el Yijinjing es un conjunto de principios y que las rutinas de la CHQA no son el formato original; ${tag("no")} la leyenda de Bodhidharma no está comprobada. Lo que tienes aquí es una versión moderna estandarizada.</div>
 ${lst}
 ${guiaGrupo("Yijinjing","Cada forma de arriba enlaza a su minuto en el vídeo «12 Forms Tutorial» (Flash Dniwer); los demás no los he cronometrado. Compáralas con el manual: algunas versiones difieren.")}
 <h2>Qué dice la investigación</h2><div class="card">${tag("inv")} Una revisión de 2024 (10 ensayos, 590 personas mayores de 60) halló efectos grandes en la prueba de levantarse de la silla, pero con certeza baja y sin ensayos de alta calidad. Ver <a href="#/evidencia">Evidencia</a>. ${tag("no")} Las afirmaciones del prólogo del manual (prevenir y curar enfermedades de varios sistemas) no citan estudios.</div>
 <div class="callout warn"><b class="t">Seguridad</b>${tag("seg")} Las formas 8 (sentadilla), 10 (arco inverso) y 11 (flexión profunda con piernas rectas) exigen progresión. Rango corto primero. Sin retener el aire. Sin apretar la mandíbula. Si hay mareo al incorporarte, dolor lumbar o cervical: para.</div>`;
};

PAGES.cuerpo=()=>`<div class="crumb">Entender</div><h1>Cuerpo y fascias</h1><p class="lead">La parte del curso donde el lenguaje de la tradición se encuentra con la anatomía moderna.</p>
 <h2>Principios de movimiento que aparecen en todas partes</h2>
 <div class="grid">${PRINCIPIOS.map(p=>`<div class="card"><h3>${p.t}</h3><p>${p.d}</p><small style="color:var(--tx3)">Fuente: ${p.fuente}</small></div>`).join("")}</div>
 <h2>Fascia y cadenas miofasciales</h2>
 <div class="card"><p>${tag("inv")} El tejido conectivo responde a la carga regular, tiene abundantes receptores y se renueva despacio: la regla práctica es progresar con paciencia.</p>
 <p>${tag("no")} Que las «líneas» de Myers sean cadenas funcionales reales en el cuerpo vivo, o que tratar una línea cambie otra a distancia, no está demostrado. El propio Myers lo dice.</p>
 <p>${tag("mine")} Las usamos como mapa de atención: Baduanjin 2, 5 y 7 con espiral y funcionales; 6 con la línea posterior; 1 con la anterior y los brazos.</p></div>
 <h2>Cuidado con prometer demasiado</h2>
 <div class="card"><p>${tag("inv")} Lederman cuestiona el estiramiento: el estiramiento vigoroso antes de rendir no previene lesiones y puede reducir la fuerza temporalmente (del 4,5 al 28 % según estudios que cita). Es una postura polémica: otros capítulos del libro defienden formas dinámicas.</p>
 <p>${tag("inv")} Hipermovilidad: más flexibilidad no es mejor. Si eres muy flexible, no fuerces extremos.</p>
 <p>${tag("mine")} Por eso no prometo que el Baduanjin «estira la fascia» ni que «mejora cualquier deporte». Lo presento como movilidad suave y coordinación específica.</p></div>
 <h2>Del suelo a la mano: la secuencia de la Fase 3</h2>
 <div class="card"><ol><li>Pies: reparte el peso por toda la planta, rodillas sueltas.</li><li>Cadera: plegar desde la ingle (kua), pelvis estable.</li><li>Cintura: rota o inclina como eje.</li><li>Hombros y codos: caen y siguen.</li><li>Manos: llegan después.</li></ol><p>${tag("mine")} Wayne lo resume como «de los pies, dirigido por la cintura, expresado en las manos». Myers lo llama iniciación proximal con retardo distal.</p></div>
 <h2>Plazos</h2><p>${tag("inv")} El colágeno se renueva lentamente. Los autores sugieren de 6 a 24 meses para cambios sólidos en el tejido conectivo (guía de los autores, no un resultado de ensayo). Tu curso de 16 semanas construye hábito y coordinación, no «transforma tus tendones».</p>`;

PAGES.respiracion=()=>`<div class="crumb">Entender</div><h1>Respiración y presencia</h1><p class="lead">Respirar sin forzar es la base. La presencia se entrena igual: poco, a menudo y sin esperar fuegos artificiales.</p>
 <h2>Respiración abdominal natural</h2>
 ${guiaGrupo("Respiración y postura","Los dos primeros son de respiración; el tercero, de la postura de pie. Ninguno enseña retenciones: si un vídeo te las propone, ignóralas.")}
 <div class="card"><p>${tag("trad")} Las cinco palabras de Mitchell: quieta, profunda, cómoda, lenta y suave como algodón. El manual de la CHQA recomienda empezar con respiración natural y pasar a abdominal solo cuando los movimientos estén dominados.</p>
 <ol><li>Sentado o de pie, una mano en el abdomen.</li><li>Inhala por la nariz: el abdomen se expande suave.</li><li>Exhala sin empujar. Sin forzar, sin retener.</li><li>Cinco minutos. Si hay mareo, vuelve a respirar normal.</li></ol></div>
 <div class="callout warn"><b class="t">Reglas</b>${tag("seg")} No retengas el aire. No hagas respiración abdominal inversa ni técnicas de «embrión» sin profesor presencial. Si jadeas, estás yendo demasiado fuerte.</div>
 <h2>¿Qué dice la investigación?</h2>
 <div class="card"><p>${tag("inv")} Una revisión de 223 estudios (2022) encontró que la respiración lenta voluntaria aumenta la variabilidad cardiaca ligada al nervio vago. Otra, con 31 estudios, halló descensos moderados de presión sistólica y un efecto marginal sobre el estrés percibido en adultos sanos.</p>
 <p>${tag("no")} Eso no demuestra «circulación de qi». Describe efectos fisiológicos de respirar despacio.</p></div>
 <h2>Presencia: tres prácticas sencillas</h2>
 <div class="grid"><div class="card"><h3>De pie, 5 minutos</h3><p>Pies a la anchura de los hombros, rodillas sueltas, cabeza «colgada de un hilo». Siente el peso bajando y el apoyo subiendo. Es la postura de partida de todo el Baduanjin.</p>${tag("mine")}</div>
 <div class="card"><h3>El diario del cuerpo</h3><p>Después de cada sesión, escribe dónde notaste tensión, calor, peso o calma. Es entrenar la interocepción. No lo mides como logro.</p>${tag("mine")}</div>
 <div class="card"><h3>Relajar a lo largo del día</h3><p>Tres veces al día, suelta mandíbula, hombros y manos durante tres respiraciones. Tiene sentido por el principio de relajación activa (sung).</p>${tag("mine")}</div></div>
 <h2>Los «signos» de la práctica</h2>
 <p>${tag("trad")} Cohen habla de calor, peso, vibración y expansión como señales de qi. ${tag("mine")} Son sensaciones habituales de la relajación profunda; no demuestran un flujo ni indican progreso. Útiles para el diario, no como meta.</p>
 <h2>Y tu trabajo con respiración y meditación</h2>
 <div class="card"><p>Tu objetivo es que el qigong complemente tus meditaciones y tu trabajo tipo Grof para tomar presencia. ${tag("mine")} Una forma razonable: el qigong como práctica corporal tranquila, en un día o momento distinto de las sesiones intensas, y sin buscar estados. ${tag("no")} La relación entre estas prácticas no está estudiada en lo que he leído.</p></div>
 ${AVISO}`;

PAGES.evidencia=()=>{
 const rows=EVIDENCIA.map(e=>`<tr><td><b>${e.tema}</b><br>${tag(e.tag)}</td><td>${e.url?`<a href="${e.url}" target="_blank" rel="noopener">${e.ref}</a>`:e.ref}</td><td>${e.res}</td><td>${e.lim}</td></tr>`).join("");
 return `<div class="crumb">Contrastar</div><h1>Evidencia</h1><p class="lead">Qué hay publicado y cuánto confiar. Resúmenes leídos el 25-12-2026; no he leído los artículos completos.</p>
 <div class="callout gold"><b class="t">Cómo leerlo</b>Casi todos los ensayos son pequeños y sin cegamiento posible. Casi toda la evidencia está en personas mayores de 60, no en adultos de tu edad. Que algo «mejore» una puntuación no prueba el mecanismo (qi, meridianos, etc.).</div>
 <div class="tw"><table><tr><th>Tema</th><th>Fuente</th><th>Qué dice</th><th>Límites</th></tr>${rows}</table></div>
 <h2>Lo que dicen los libros pero no he verificado</h2>
 <div class="card"><p>El libro de Wayne cita reducciones de la presión arterial, mejoras en dolor lumbar y osteopenia. Son cifras del autor y no las he contrastado con los artículos originales: están en la <a href="#/investigar">lista de tareas</a>.</p></div>
 <h2>Resumen en cinco frases</h2>
 <div class="card"><ol><li>${tag("inv")} El tai chi reduce el número de personas que se caen (en mayores).</li><li>${tag("inv")} Baduanjin y Yijinjing mejoran medidas de fuerza y equilibrio en estudios pequeños de calidad limitada.</li><li>${tag("inv")} Respirar lento tiene efectos fisiológicos medibles.</li><li>${tag("trad")} Qi, meridianos, dantian: marco de la tradición.</li><li>${tag("no")} Chakras como estructuras, curación de enfermedades por qigong, líneas de Myers como cadenas reales.</li></ol></div>`;
};

PAGES.investigar=()=>{
 const f=S._ft||"Todas";const tipos=["Todas","Leer","Buscar","Evaluar","Aprender"];
 const rows=TAREAS.filter(t=>f==="Todas"||t.tipo===f).map(t=>`<tr><td><input type="checkbox" data-tar="${t.id}" ${S.tareas[t.id]?"checked":""}></td><td><b>${t.t}</b><br><small>${t.por}</small></td><td>${t.tipo}</td><td>${t.prio}</td><td>${t.url?`<a href="${t.url}" ${t.url[0]==="#"?"":'target="_blank" rel="noopener"'}>${t.donde}</a>`:t.donde}</td></tr>`).join("");
 const done=TAREAS.filter(t=>S.tareas[t.id]).length;
 return `<div class="crumb">Contrastar</div><h1>Por investigar</h1><p class="lead">Cosas por mirar, aprender o evaluar antes y durante el curso. ${done} de ${TAREAS.length} hechas.</p>
 <div class="chips">${tipos.map(t=>`<span class="chip ${f===t?"on":""}" data-ft="${t}">${t}</span>`).join("")}</div>
 <div class="tw"><table><tr><th></th><th>Tarea y por qué</th><th>Tipo</th><th>Prioridad</th><th>Dónde</th></tr>${rows}</table></div>`;
};

PAGES.videos=()=>{
 const grupos=[...new Set(VIDEOS.map(v=>v.g))];
 const ev=S.videoEval||{};
 return `<div class="crumb">Contrastar</div><h1>Vídeos y fotos</h1>
 <p class="lead">Los vídeos están comprobados en lo básico: <b>existen y su título y canal coinciden</b> con lo que anotó la búsqueda. <b>No los he visto enteros</b>: compruébalos tú con la lista de criterios antes de fiarte.</p>
 ${callout("Cuidado","Un vídeo no sustituye a un profesor ni a tu libro. Muchos prometen beneficios sin fuentes. Si algo duele, para.","warn")}
 ${grupos.map(g=>`<h2>${g}</h2><div class="vlist">${VIDEOS.filter(v=>v.g===g).map(v=>`<div class="vcard">${vidEmbed(v.id,v.t)}<h4>${esc(v.t)}</h4><p>${esc(v.c)} · ${v.idioma}</p><p>${esc(v.nota)}</p><p><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir en YouTube</a></p><label class="chk"><input type="checkbox" data-vev="${v.id}" ${ev[v.id]?"checked":""}><span>Ya lo he evaluado con los criterios</span></label></div>`).join("")}</div>`).join("")}
 <h2>Lista de criterios para evaluar un vídeo</h2><div class="card"><ol>${CRITERIOS_VIDEO.map(c=>`<li>${c}</li>`).join("")}</ol></div>
 <h2>Fotos y tus propios vídeos</h2>
 <div class="card"><p>Cada pieza tiene huecos para fotos. Para que aparezcan, sube las imágenes al repositorio en estas rutas:</p><ul><li><code>media/baduanjin/1.jpg</code> a <code>8.jpg</code> (y <code>1-b.jpg</code> para una segunda vista)</li><li><code>media/yijinjing/1.jpg</code> a <code>12.jpg</code></li></ul><p>También puedes añadir enlaces a vídeos propios en cada pieza (se guardan en tu navegador).</p>
 <p><b>Cómo grabarte:</b> móvil a la altura de la cadera, a 2 m. Haz una toma de frente y otra de perfil. Revisa pies, rodillas, hombros y cuello. Es la forma más barata de corregir la postura.</p></div>`;
};

PAGES.diario=()=>{
 const hoy=new Date().toISOString().slice(0,10);
 const ent=[...S.diary].reverse().map((d,ix)=>{const i=S.diary.length-1-ix;return `<div class="card"><b>${d.fecha}</b> · ${esc(d.fase||"")} · ${d.min||"?"} min · calma ${d.c1||"-"}→${d.c2||"-"}<p><b>Movimientos:</b> ${esc(d.mov||"")}<br><b>Noté:</b> ${esc(d.noto||"")}<br><b>Me costó:</b> ${esc(d.costo||"")}<br><b>Molestias:</b> ${esc(d.mol||"ninguna")}<br><b>Para la próxima:</b> ${esc(d.prox||"")}</p><button class="btn" data-deldia="${i}">Borrar</button></div>`}).join("");
 const med=[...S.medidas].reverse().map((m,ix)=>`<tr><td>${m.f}</td><td>${esc(m.k)}</td><td>${esc(m.v)}</td><td><button class="btn" data-delmed="${S.medidas.length-1-ix}">×</button></td></tr>`).join("");
 return `<div class="crumb">Practicar</div><h1>Diario y experimento</h1><p class="lead">Dos cosas: el diario de cada sesión y un experimento personal de 8 semanas. Todo se guarda en tu navegador; exporta para no perderlo.</p>
 <div class="card"><h3>Nueva entrada</h3><form id="fd"><div class="grid"><div><label class="f">Fecha</label><input type="date" name="fecha" value="${hoy}"></div><div><label class="f">Fase</label><input type="text" name="fase" placeholder="Fase 1"></div><div><label class="f">Minutos</label><input type="number" name="min"></div><div><label class="f">Calma antes (0-10)</label><input type="number" min="0" max="10" name="c1"></div><div><label class="f">Calma después (0-10)</label><input type="number" min="0" max="10" name="c2"></div></div>
 <label class="f">Movimientos</label><input type="text" name="mov"><label class="f">Qué he notado</label><textarea name="noto"></textarea><label class="f">Qué me ha costado</label><textarea name="costo"></textarea><label class="f">Molestias</label><input type="text" name="mol" placeholder="ninguna"><label class="f">Para la próxima</label><input type="text" name="prox"><div class="cta"><button class="btn primary" type="submit">Guardar entrada</button></div></form></div>
 <h2>Entradas (${S.diary.length})</h2>${ent||"<p>Aún no hay entradas.</p>"}
 <div class="cta"><button class="btn" id="expmd">Copiar como Markdown (curso_qigong.md)</button><button class="btn" id="expjson">Descargar copia de seguridad</button><label class="btn">Importar copia<input type="file" id="impjson" accept=".json" hidden></label></div>
 <h2>Experimento personal de 8 semanas (n=1)</h2>
 <p>${tag("mine")} Un diseño sencillo para saber qué te cambia. Mide en la semana 0, 4 y 8.</p>
 <div class="tw"><table><tr><th>Medida</th><th>Cómo</th><th>Cuándo</th></tr>${PROTOCOLO_N1.map(p=>`<tr><td><b>${p.m}</b></td><td>${p.c}</td><td>${p.cuando}</td></tr>`).join("")}</table></div>
 <div class="card"><h3>Registrar una medida</h3><form id="fm" style="display:grid;gap:8px;grid-template-columns:1fr 1fr 1fr auto"><input type="date" name="f" value="${hoy}"><input type="text" name="k" placeholder="Medida (p. ej. silla 30 s)"><input type="text" name="v" placeholder="Valor"><button class="btn primary">Añadir</button></form>
 <div class="tw" style="margin-top:12px"><table><tr><th>Fecha</th><th>Medida</th><th>Valor</th><th></th></tr>${med||"<tr><td colspan=4>Sin medidas.</td></tr>"}</table></div></div>
 <div class="callout warn"><b class="t">Límites</b>Es un experimento de una sola persona y sin grupo de control: no prueba causa y efecto, y la expectativa influye. Sirve para conocerte, no para afirmar nada general. Si una prueba te da mareo o dolor, párala.</div>`;
};

PAGES.glosario=()=>`<div class="crumb">Contrastar</div><h1>Glosario</h1><div class="tw"><table>${GLOSARIO.map(g=>`<tr><td><b>${g[0]}</b></td><td>${g[1]}</td></tr>`).join("")}</table></div>`;

PAGES.fuentes=()=>`<div class="crumb">Contrastar</div><h1>Fuentes</h1>
 <h2>Libros del proyecto</h2><ul>${LIBROS.map(l=>`<li>${l}</li>`).join("")}</ul>
 <h2>Estudios y revisiones consultados (resúmenes)</h2><ul>${EVIDENCIA.filter(e=>e.url).map(e=>`<li><a href="${e.url}" target="_blank" rel="noopener">${e.ref}</a></li>`).join("")}</ul>
 <h2>Vídeos comprobados</h2><p>Ver <a href="#/videos">Vídeos</a>.</p>
 <div class="callout gold"><b class="t">Rigor</b>Los libros tradicionales apenas citan estudios; sus afirmaciones de salud no se han tratado como pruebas. Las notas de estudio de cada libro están en la carpeta del proyecto.</div>
 <h2>Qué no he hecho</h2><p>No he visto los vídeos enteros, no he leído los artículos completos (solo los resúmenes) y no puedo ver tu postura.</p>`;

window.QG={guiaGrupo,PAGES,NAV,get S(){return S},save,tag,callout,esc,route:()=>route(),$,$$,score,hooks:[],addXP(n){S.xp=(S.xp||0)+n;save();updateMini()}};
/* ---------- router ---------- */
function route(){
 const h=(location.hash||"#/").replace(/^#\/?/,"");
 const [name,arg]=h.split("/");
 const key=name||"home";
 const fn=PAGES[key]||PAGES.home;
 $("#view").innerHTML=fn(arg)+`<footer class="f">Curso de qigong y artes internas · Información educativa, no consejo médico · Contenido generado con ayuda de IA: contrástalo.</footer>`;
 $$("nav.side a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+(key==="home"?"":key)||(key!=="home"&&a.getAttribute("href").startsWith("#/"+key))));
 window.scrollTo(0,0);
 $$("nav.side details.ng").forEach(d=>{if(d.querySelector("a.on"))d.open=true});$("nav.side").classList.remove("open");document.body.classList.remove("menu-open");
 updateMini();bind();if(key==="home")qi();
}
function updateMini(){const s=score();$("#mini").innerHTML=`<b>${s}</b>/80 · ${nivel(s).nombre} · ⚡${(window.QG&&window.QG.xpTotal)?window.QG.xpTotal():(S.xp||0)}`}
function buildNav(){
 $("nav.side").innerHTML=NAV.map((g,i)=>`<details class="ng" data-g="${i}"><summary>${g[0]}</summary>${g[1].map(l=>`<a href="${l[0]}">${l[1]}</a>`).join("")}</details>`).join("");
}

/* ---------- eventos ---------- */
function bind(){
 $$("[data-chk]").forEach(c=>c.onchange=()=>{S.checks[c.dataset.chk]=c.checked;save();const y=scrollY;route();scrollTo(0,y)});
 $$("[data-tar]").forEach(c=>c.onchange=()=>{S.tareas[c.dataset.tar]=c.checked;save();const y=scrollY;route();scrollTo(0,y)});
 $$("[data-vev]").forEach(c=>c.onchange=()=>{S.videoEval[c.dataset.vev]=c.checked;save()});
 $$("[data-ft]").forEach(c=>c.onclick=()=>{S._ft=c.dataset.ft;route()});
 $$("[data-nota]").forEach(t=>t.oninput=()=>{S.notas=S.notas||{};S.notas[t.dataset.nota]=t.value;save()});
 $$(".vid button").forEach(b=>b.onclick=()=>{const w=b.parentNode;w.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${w.dataset.vid}?autoplay=1&rel=0" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`});
 $$("[data-addvid]").forEach(b=>b.onclick=()=>{const k=b.dataset.addvid,u=$("#mv-u-"+k).value.trim(),t=$("#mv-t-"+k).value.trim();if(!/^https?:\/\//.test(u))return alert("Pega un enlace que empiece por http");S.misVideos.push({k,u,t});save();route()});
 $$("[data-delvid]").forEach(b=>b.onclick=()=>{S.misVideos.splice(+b.dataset.delvid,1);save();route()});
 const fd=$("#fd");if(fd)fd.onsubmit=e=>{e.preventDefault();S.diary.push(Object.fromEntries(new FormData(fd)));save();route()};
 const fm=$("#fm");if(fm)fm.onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(new FormData(fm));if(!o.k||!o.v)return;S.medidas.push(o);save();route()};
 $$("[data-deldia]").forEach(b=>b.onclick=()=>{if(confirm("¿Borrar esta entrada?")){S.diary.splice(+b.dataset.deldia,1);save();route()}});
 $$("[data-delmed]").forEach(b=>b.onclick=()=>{S.medidas.splice(+b.dataset.delmed,1);save();route()});
 const em=$("#expmd");if(em)em.onclick=()=>{const md=S.diary.map(d=>`### Fecha: ${d.fecha}\n- Fase y movimientos: ${d.fase||""} ${d.mov||""}\n- Minutos: ${d.min||""}\n- Qué he notado: ${d.noto||""}\n- Qué me ha costado: ${d.costo||""}\n- Molestias: ${d.mol||"ninguna"}\n- Para la próxima: ${d.prox||""}\n`).join("\n");navigator.clipboard.writeText(md).then(()=>alert("Copiado. Pégalo en curso_qigong.md"),()=>prompt("Copia el texto:",md))};
 const ej=$("#expjson");if(ej)ej.onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="qigong-copia.json";a.click();S.lastBackup=Date.now();save()};
 const ij=$("#impjson");if(ij)ij.onchange=()=>{const f=ij.files[0];if(!f)return;f.text().then(t=>{try{S=Object.assign(S,JSON.parse(t));save();route()}catch(e){alert("Archivo no válido")}})};
 // mapa
 $$(".node").forEach(n=>n.onclick=()=>{$$(".node").forEach(x=>x.classList.remove("on"));n.classList.add("on");const id=n.dataset.id;let h="";
  if(n.dataset.k==="ch"){const c=CHAKRAS.find(x=>x.id===id);h=`<h3 style="color:${c.col}">${c.nom} · ${c.es}</h3><p><small>${c.zona}</small></p><p>${tag("trad")} ${c.trad}</p><p>${tag("mine")} Relación: ${c.dant}</p><p>${tag("mine")} Movimientos: ${c.mov}</p><p>${tag("no")} No hay evidencia científica de que exista como estructura.</p>`}
  else{const d=DANTIAN.find(x=>x.id===id);h=`<h3 style="color:var(--gold)">${d.nom}</h3><p><small>${d.zona}</small></p><p>${tag("trad")} ${d.txt}</p><p>${tag("no")} Sin correlato anatómico demostrado.</p>`}
  $("#bpanel").innerHTML=h+(window.fichaMapa?window.fichaMapa(id):"")});
 $$("#layers .chip").forEach(c=>c.onclick=()=>{c.classList.toggle("on");const m={chk:".gchk",dan:".gdan",flu:".gflu"}[c.dataset.l];$(m).style.display=c.classList.contains("on")?"":"none"});
 (window.QG.hooks||[]).forEach(h=>h());
}

/* ---------- búsqueda ---------- */
let IDX=null;
function buildIdx(){IDX=[];Object.keys(PAGES).forEach(k=>{try{const d=document.createElement("div");d.innerHTML=PAGES[k]();const t=d.textContent.replace(/\s+/g," ");const h=(d.querySelector("h1")||{}).textContent||k;IDX.push({k,h,t})}catch(e){}});BDJ.forEach(m=>IDX.push({k:"baduanjin/"+m.n,h:m.n+". "+m.es,t:[m.idea,m.postura,m.recorrido,m.errores.join(" ")].join(" ")}))}
function doSearch(q){const R=$("#results");q=q.trim().toLowerCase();if(q.length<2){R.style.display="none";return}if(!IDX)buildIdx();
 const res=IDX.filter(x=>x.t.toLowerCase().includes(q)||x.h.toLowerCase().includes(q)).slice(0,8);
 R.innerHTML=res.map(x=>{const i=x.t.toLowerCase().indexOf(q);const sn=i<0?"":"…"+esc(x.t.slice(Math.max(0,i-40),i+90))+"…";return `<a href="#/${x.k==="home"?"":x.k}"><b>${esc(x.h)}</b><small>${sn}</small></a>`}).join("")||"<a><small>Sin resultados</small></a>";R.style.display="block"}

/* ---------- canvas de qi ---------- */
let raf=0;
function qi(){
 const c=$("#qi");if(!c)return;cancelAnimationFrame(raf);
 const ctx=c.getContext("2d");let W,H,P=[],mx=-999,my=-999;
 const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function size(){W=c.width=c.offsetWidth*devicePixelRatio;H=c.height=c.offsetHeight*devicePixelRatio;P=[];const n=Math.min(140,Math.floor(W*H/22000));for(let i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,h:Math.random()})}
 size();addEventListener("resize",size);
 c.parentNode.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)*devicePixelRatio;my=(e.clientY-r.top)*devicePixelRatio});
 let t=0;
 function f(){t+=.004;ctx.fillStyle="rgba(8,12,17,.09)";if(document.documentElement.dataset.theme==="light")ctx.fillStyle="rgba(246,244,238,.12)";ctx.fillRect(0,0,W,H);
  for(const p of P){const a=Math.sin(p.x*.0016+t*2)*1.6+Math.cos(p.y*.002-t)*1.6;let vx=Math.cos(a)*1.1,vy=Math.sin(a)*1.1;
   const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<180*devicePixelRatio){vx+=dx/d*2.4;vy+=dy/d*2.4}
   ctx.strokeStyle=`hsla(${160+p.h*120},80%,60%,.55)`;ctx.lineWidth=1.4*devicePixelRatio;ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=vx*devicePixelRatio;p.y+=vy*devicePixelRatio;ctx.lineTo(p.x,p.y);ctx.stroke();
   if(p.x<0||p.x>W||p.y<0||p.y>H){p.x=Math.random()*W;p.y=Math.random()*H}}
  if(!rm)raf=requestAnimationFrame(f)}
 if(rm){for(let i=0;i<200;i++)f()}else f();
}

/* ---------- arranque ---------- */
function init(){
 document.documentElement.dataset.theme=S.theme||"dark";
 buildNav();
 $("#theme").onclick=()=>{S.theme=S.theme==="light"?"dark":"light";document.documentElement.dataset.theme=S.theme;save()};
 $("#menu").onclick=()=>{const n=$("nav.side");n.classList.toggle("open");document.body.classList.toggle("menu-open",n.classList.contains("open"))};
 const q=$("#q");q.oninput=()=>doSearch(q.value);q.onfocus=()=>doSearch(q.value);
 document.addEventListener("click",e=>{if(!e.target.closest(".search"))$("#results").style.display="none"});
 addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
 addEventListener("hashchange",route);route();
}
document.addEventListener("DOMContentLoaded",init);
})();
