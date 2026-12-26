// Integración del material de estudio (Castaneda, Jung, Grof, Grinberg, neurociencia, filosofía…)
// con palabras propias, certeza explícita y sin nada personal. Datos en js/data/xm_apuntes.js
(function(){
"use strict";
const Q=window.QG, P=Q.PAGES, tag=Q.tag, callout=Q.callout, esc=Q.esc, $=Q.$, $$=Q.$$;
const XM=window.XM||{};
const md=s=>esc(s||"").replace(/\*([^*]+)\*/g,"<em>$1</em>");
const EM={"🟢":"inv","🟡":"trad","🔴":"no","⛔":"seg"};
const SEG=callout("Seguridad","Movimiento suave, sin forzar y sin retener la respiración. Dolor agudo, mareo, opresión en el pecho o una molestia que persiste: para y consulta a un profesional sanitario. Nada de esta sección sustituye a la medicina ni a la psicología.","warn");
const LEYENDA=`<div class="card"><p><b>Cómo leer la certeza.</b> 🟢 ${tag("inv")} hay investigación razonable · 🟡 ${tag("trad")} tradición, modelo del autor o idea razonable sin prueba directa · 🔴 ${tag("no")} no demostrado · ⛔ ${tag("seg")} riesgo o choca con las reglas de seguridad: no se practica.</p>
<p><small>Los apuntes salen de una lectura <b>parcial</b> de cada libro, con mis palabras (sin copiar texto). Los datos de estudios que citan los propios autores no están contrastados con las fuentes originales.</small></p></div>`;

function card(id){
 const d=XM[id]; if(!d) return "";
 const em=(d.c.match(/🟢|🟡|🔴|⛔/)||["🟡"])[0];
 const row=(l,t)=>t?`<p><b>${l}.</b> ${md(t)}</p>`:"";
 return `<details class="xm-card"><summary><b>${md(d.t)}</b> ${tag(EM[em])}</summary>
 ${row("Idea",d.i)}${row("Para qué sirve",d.s)}${row("Práctica",d.p)}${row("Certeza",d.c)}${d.f?`<p><small>Fuente: ${md(d.f)}</small></p>`:""}</details>`;
}
const cards=ids=>ids.map(card).join("");
const noEntra=ids=>`<h2>Lo que no entra en el curso</h2><div class="callout warn"><b class="t">Se cuenta, pero no se practica</b>Estas ideas aparecen en los libros y las dejo señaladas para que sepas por qué no están: riesgo físico o psicológico, o sin base.</div>${cards(ids)}`;

/* ---------- Meditar y profundizar ---------- */
const TEMAS={
 atencion:{n:"Atención y presencia",ic:"🎯",d:"La práctica base: parar el comentario mental, sostener la atención, volver al presente. Es lo que enlaza el qigong con la meditación.",ids:["c1","c9","B1","B2","B4","B18","M1","M2","M3","M4","M5","H2","n14","n15","n65"],intro:"Lo más sólido de todo el apartado: entrenar la atención con poco tiempo y mucha regularidad. Las ideas de varios autores coinciden en lo práctico."},
 castaneda:{n:"Castaneda: guerrero y silencio interno",ic:"🦅",d:"Ideas prácticas del ciclo de don Juan, separadas de las afirmaciones extraordinarias.",ids:["c5","c6","c3","c4","c10","c11","c12","c13","c14","c2","c15","c8"],no:["c7","c16"],intro:"Aviso de fiabilidad: Castaneda presentó sus libros como trabajo de campo con un brujo yaqui, pero muchos críticos y biógrafos sostienen que buena parte es ficción o mezcla, y no hay forma independiente de comprobar quién era don Juan. Además, su sistema de movimientos (Tensegridad) se vende hoy en cursos de pago. Aquí se usa como fuente de ideas y de ejercicios de atención, no como autoridad sobre la realidad ni sobre la salud."},
 jung:{n:"Jung: símbolo, sombra, individuación",ic:"🌗",d:"Cómo trabajar imágenes y sueños sin convertirlos en un diccionario.",ids:["J1","J2","J3","J4","J5","J6","J7","J8","J9","J10","J11","J12","J13","J14","J15","J18","J20","J21"],intro:"Jung es psicología analítica: un marco rico para pensar, no una ciencia experimental. Sirve para mirar imágenes, sueños y sombra con curiosidad. Para trabajar con material intenso, mejor acompañamiento profesional."},
 grof:{n:"Grof: mapa de estados no ordinarios",ic:"🌀",d:"La cartografía de Stanislav Grof (biográfico, perinatal, transpersonal) con lo que se puede y no se puede afirmar.",ids:["g1","g2","g3","g5","g6","g7","g8","g19","g20","g21","g32","g33","g35","g36"],no:["g4","g34"],intro:"Grof ofrece un lenguaje para ordenar vivencias intensas. Las matrices perinatales y la idea de que el cerebro sea solo un canal son hipótesis sin demostrar. La respiración holotrópica no forma parte del curso (ver abajo)."},
 grinberg:{n:"Grinberg: teoría sintérgica",ic:"🧠",d:"Qué proponía el neurofisiólogo mexicano y qué parte es práctica de atención aprovechable.",ids:["g9","g10","g11","g12","g13","g43","g45","g47","g46"],intro:"Una teoría especulativa. Sin replicación independiente sólida de sus experimentos posteriores (por contrastar). Útil como inspiración; no se cita como hecho."},
 chamanismo:{n:"Chamanismo (Eliade)",ic:"🥁",d:"Contexto antropológico: iniciación, calor interno, viaje del alma, ritmo.",ids:["g14","g15","g16","g17","g18","g37","g31"],intro:"Mircea Eliade fue historiador de las religiones: sirve para ubicar culturalmente lo que otros autores mezclan. No se llama «chamánico» al qigong."},
 hermetismo:{n:"Hermetismo práctico (Bardon)",ic:"⚗️",d:"Disciplina de práctica y ejercicios mentales; se filtran las afirmaciones físicas y médicas falsas.",ids:["B3","B5","B6","B7","B8","B9","B11","B16","B17"],intro:"El libro de Bardon mezcla ejercicios mentales útiles con ideas físicas y médicas falsas y promesas de poderes. De él se aprovecha la constancia y algunos ejercicios de atención. Todo lo demás, en rojo."},
 integral:{n:"Marco integral (Wilber)",ic:"🧭",d:"Estados y estructuras, cuadrantes, falacia pre/trans, y cómo validar una práctica.",ids:["W1","W2","W3","W4","W5","W6","W7","W11","W12","W13","W16","W10"],intro:"Un mapa ambicioso, con críticas serias que conviene tener a mano. Se usa para ordenar ideas, no como verdad."},
 nodualidad:{n:"No dualidad y autoindagación",ic:"🪞",d:"Nisargadatta, Ramana, Watts, Gibran, Singer: dejar de identificarse con el flujo mental y mirar quién lo nota.",ids:["n1","n2","n3","n4","n5","n9","n10","n11","n26","n29","n33","n35","n36","n37","n38","n54","n56","n57"],intro:"Son marcos tradicionales de autoobservación. Las promesas de liberación o desaparición del yo no se pueden comprobar y no son meta del curso. Cuidado con la obediencia a un maestro: aquí se contrasta."},
 neurociencia:{n:"Neurociencia de la meditación",ic:"🔬",d:"Brewer, Newberg, Metzinger, Damasio: qué se sabe del hábito, la rumiación, el yo y las experiencias de unidad.",ids:["M6","M7","M8","M9","M10","M11","M12","M13","M14","M15","M17","M20","M23","M25","M26","M27"],no:["M22"],intro:"Datos de estudios según los autores; sin contrastar con las fuentes primarias. Es el contrapeso científico del resto del apartado."},
 filosofia:{n:"Filosofía como práctica (Hadot)",ic:"📜",d:"Los ejercicios espirituales de la filosofía antigua: atención, escritura, examen de uno mismo.",ids:["H1","H3","H4","H5","H6","H7","H9","H10","H13"],intro:"Antídoto contra el gurú y contra la teoría sin práctica: filosofar es un modo de vivir."}
};
P.profundizar=(arg)=>{
 const T=arg&&TEMAS[arg];
 if(arg==="pineal") return pineal();
 if(T){
  const hay=(T.ids||[]).filter(i=>XM[i]).length;
  return `<div class="crumb"><a href="#/profundizar">Meditar y profundizar</a> › ${esc(T.n)}</div><h1>${T.ic} ${esc(T.n)}</h1>
  <p class="lead">${esc(T.d)}</p>${callout("Antes de leer",esc(T.intro),"gold")}
  ${LEYENDA}<h2>Apuntes (${hay})</h2><p><small>Pulsa cada apunte para abrirlo.</small></p>${cards(T.ids)}${T.no?noEntra(T.no):""}
  <div class="pager"><a href="#/profundizar">← Todos los temas</a><a href="#/diario">Anotar en el diario →</a></div>${SEG}`;
 }
 const tiles=Object.keys(TEMAS).map(k=>{const t=TEMAS[k];return `<a class="tile" href="#/profundizar/${k}"><b>${t.ic} ${esc(t.n)}</b><p>${esc(t.d)}</p><p><small>${t.ids.filter(i=>XM[i]).length} apuntes</small></p></a>`}).join("");
 return `<div class="crumb">Entender</div><h1>Meditar y profundizar</h1>
 <p class="lead">Segunda parte del curso: después del cuerpo y la calma, mirar adentro. Aquí se juntan práctica de atención, mapas de la psique (Jung, Grof), tradición del guerrero (Castaneda), no dualidad y la neurociencia que los contrasta. <b>Mapas, no verdades.</b></p>
 ${callout("Cómo se usa esta sección","Primero la práctica base (atención y presencia). Los demás temas son marcos para pensar: úsalos para entender lo que te pase al practicar, no para explicarlo todo. Todo lleva su certeza y su fuente.","gold")}
 ${LEYENDA}
 <div class="grid">${tiles}<a class="tile" href="#/profundizar/pineal"><b>🔆 Tercer ojo y glándula pineal</b><p>Qué se sabe de la pineal y qué no, y por qué no hay protocolo.</p></a><a class="tile" href="#/suenos"><b>🌙 Sueños</b><p>Diario de sueños, método de Jung, sueño lúcido y qué se descarta.</p></a></div>
 <div class="callout warn"><b class="t">Sustancias controladas</b>El curso no incluye psilocibina («setas»), ayahuasca ni otras sustancias controladas, ni recomienda usarlas. Aparecen en algunos libros (Castaneda, Grof, Eliade); se citan como contexto histórico o de investigación clínica, nunca como práctica. Tienen riesgos psiquiátricos y legales.</div>
 <h2>Qué no hacemos</h2>
 <div class="card"><ul><li>${tag("seg")} Hiperventilar y luego retener el aire «hasta el límite» para activar la pineal o generar DMT: puede provocar desmayo y su mecanismo no está demostrado.</li><li>${tag("seg")} Ayunos largos, privación de sueño o dolor para «mover el punto de encaje».</li><li>${tag("seg")} Respiración holotrópica en solitario.</li></ul></div>
 ${SEG}`;
};
function pineal(){
 return `<div class="crumb"><a href="#/profundizar">Meditar y profundizar</a> › Pineal</div><h1>🔆 Tercer ojo y glándula pineal</h1>
 <p class="lead">Lo que se puede decir con honestidad.</p>
 <div class="card"><h3>Qué hay de cierto</h3><p>${tag("inv")} La glándula pineal existe, está en el centro del cerebro y participa en la producción de melatonina, ligada al ritmo de sueño y vigilia. Es conocimiento básico de fisiología.</p></div>
 <div class="card"><h3>Qué es tradición</h3><p>${tag("trad")} En la tradición india, el chakra Ajna (entrecejo) se asocia a intuición y visión interior. En el taoísmo se habla de un dantian superior y del «palacio de ni wan». Con frecuencia se equiparan con la pineal: es una síntesis moderna, no un hecho.</p></div>
 <div class="card"><h3>Qué no está demostrado</h3><p>${tag("no")} Que la respiración o la meditación «activen» la pineal, que produzca DMT en cantidad psicoactiva en personas, que su «calcificación» se disuelva con prácticas o que exista un «tercer ojo» como órgano. Es una hipótesis popular; no hay prueba en humanos.</p></div>
 <div class="callout warn"><b class="t">Por qué no hay protocolo</b>${tag("seg")} Algunas guías proponen hiperventilar y retener el aire con contracción abdominal «hasta el límite» para comprimir la pineal. Puede provocar mareo y desmayo y no tiene base. No se enseña aquí. Si te interesa el tema, lo seguro es la <a href="#/profundizar/atencion">atención al entrecejo con mirada suave</a> (sin forzar) y leer la ficha del <a href="#/mapa">mapa</a>.</div>
 <div class="callout gold"><b class="t">Si notas visiones, luces o presión en la cabeza</b>No las persigas ni las interpretes: pausa, respiración natural y consulta si se repiten o te preocupan.</div>
 ${SEG}`;
}

/* ---------- Sueños ---------- */
P.suenos=()=>`<div class="crumb">Entender</div><h1>🌙 Sueños</h1>
 <p class="lead">Un diario de sueños es una de las prácticas más baratas y seguras: te enseña a observar sin interpretar de más. Aquí, el método de Jung, el ensueño de Castaneda y el sueño lúcido, con lo que se puede probar y lo que no.</p>
 ${callout("Empieza así","Al despertar, anota en presente lo que recuerdes, sin corregir, antes de interpretar. Añade dos campos fijos: calidad de sueño (1-5) y si recuerdas sueños. Tu diario se guarda solo en tu navegador: usa el <a href=\"#/diario\">Diario</a>.","gold")}
 ${LEYENDA}
 <h2>Hábitos y atención nocturna</h2>${cards(["sc5","sc1","sc2","sc6","sc7","sc8","sc10","S1","S2"])}
 <h2>Leer un sueño con Jung</h2>${cards(["sjS1","sjS2","sjS3","sjS4","sjS5","sjS6","sjS7","sjS8","sjS9","sjS10","sjS11","sjS12","sjS13","sjS14","M29"])}
 ${noEntra(["sc9"])}${SEG}`;

/* ---------- Cuerpo que siente ---------- */
P.sentir=()=>`<div class="crumb">Entender</div><h1>🫀 El cuerpo que siente</h1>
 <p class="lead">Antes de hablar de qi, el cuerpo manda señales. La neurociencia (Damasio, Metzinger) da un marco para lo que el qigong llama «escuchar el cuerpo». Después, pautas prácticas de postura y movimiento.</p>
 ${LEYENDA}
 <h2>Qué dice la neurociencia del cuerpo y el yo</h2>${cards(["C1","C2","C3","C4","C5","C6","C7","C8","C10","MP1","M26","M27"])}
 <h2>Postura y movimiento (pautas prácticas)</h2>${cards(["cu1","cu2","cu3","cu4","cu5","cu8","bdC2","bdC3","bdC5","bdC8","bdC9","bdC10"])}
 ${noEntra(["cu6","bdC11"])}
 <h2>Si te duele la espalda</h2>
 <div class="card"><p>${tag("inv")} La guía de la OMS para el dolor lumbar crónico (2023) recomienda programas de educación y de ejercicio, y algunas terapias físicas y psicológicas; desaconseja de forma rutinaria las fajas y la tracción. <a href="https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain" target="_blank" rel="noopener">OMS</a>.</p>
 <p>${tag("inv")} Un metaanálisis de 8 ensayos halló que qigong y taichi reducen dolor y discapacidad frente a controles, con mucha variabilidad entre estudios, muestras pequeñas y sin eventos graves; los efectos son mayores frente a controles pasivos que frente a otros ejercicios. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12173434/" target="_blank" rel="noopener">Revisión</a>.</p>
 <p>${tag("mine")} Qué hacer: movimiento suave y rango corto (regla del 70 %), caminar, y cambios de alimentación o deporte solo con criterio. Si el dolor es nuevo, dura más de unas semanas, baja por la pierna, da hormigueo o debilidad, o hay fiebre o pérdida de control de esfínteres, consulta a un profesional antes de seguir.</p></div>
 ${SEG}`;

/* ---------- Respiración, Wim Hof y frío ---------- */
const MUSICA_KEY="musica";
P.breathwork=()=>{
 const m=(Q.S[MUSICA_KEY]||[]);
 const lst=m.map((v,i)=>`<li><a href="${esc(v.u)}" target="_blank" rel="noopener">${esc(v.t||v.u)}</a> <button class="btn" data-delmus="${i}">quitar</button></li>`).join("");
 return `<div class="crumb">Entender</div><h1>🌬️ Respiración, Wim Hof y frío</h1>
 <p class="lead">Respirar bien es lo que más rinde con menos riesgo. Wim Hof y el frío se explican con sus datos y sus riesgos; aquí no hay guía de retenciones.</p>
 ${LEYENDA}
 <h2>Base: respiración suave</h2>
 <div class="card"><p>${tag("inv")} La respiración lenta y suave es la base del curso (ver <a href="#/respiracion">Respiración y presencia</a>): nasal, sin forzar, sin retener, con exhalación algo más larga. Es compatible con el qigong y con cualquier meditación.</p></div>
 ${cards(["rc1","bdR1","R1","R2","bdR3","rc3","bdR5"])}
 <h2>Método Wim Hof: qué se sabe</h2>
 <div class="card"><p>${tag("trad")} El método combina una respiración cíclica (respiraciones profundas y rápidas seguidas de retención), exposición gradual al frío y una actitud mental. Tiene mucha difusión y estudios pequeños.</p>
 <p>${tag("inv")} Una revisión sistemática reunió 9 artículos de 8 ensayos, con muestras de 15 a 48 personas y un 86 % de hombres. El hallazgo más consistente es una menor respuesta inflamatoria (menos citocinas proinflamatorias); en ánimo, calidad de vida y rendimiento deportivo los resultados son mixtos. Los autores califican la calidad del conjunto de «muy baja», con alto riesgo de sesgo y un posible conflicto de interés por la implicación del propio Wim Hof en algunos estudios. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10936795/" target="_blank" rel="noopener">Revisión sistemática</a>.</p>
 <p>${tag("mine")} Conclusión prudente: es un interés legítimo con estudios preliminares; no es un tratamiento y no debe sustituir a la medicina.</p></div>
 <div class="callout warn"><b class="t">Riesgos de la respiración con retención</b>${tag("seg")} La hiperventilación seguida de retención puede dar mareo, hormigueo y <b>desmayo</b>. <b>Nunca</b> en agua, de pie, conduciendo, en la ducha ni en la bañera. Solo sentado o tumbado en un suelo seguro, sin llevar la retención al límite y parando ante mareo u hormigueo intenso. Evítala en cardiopatías, epilepsia, embarazo, hipertensión mal controlada o antecedentes de desmayos. <b>Este curso no incluye guía paso a paso con retención.</b></div>
 <h2>Frío</h2>
 <div class="card"><p>${tag("inv")} Una revisión sobre natación en agua fría concluye que parece traer beneficios a personas sanas y con experiencia, en un modo regular, graduado y adaptado. El principal riesgo en personas no habituadas es la muerte por la respuesta inicial de shock al frío, la pérdida progresiva de eficacia al nadar y la hipotermia. <a href="https://pubmed.ncbi.nlm.nih.gov/33276648/" target="_blank" rel="noopener">PubMed</a>.</p>
 <p>${tag("inv")} La Asociación Americana del Corazón explica que la inmersión súbita provoca una subida rápida de respiración, pulso y tensión; si se jadea con la cabeza bajo el agua se puede uno ahogar en segundos; con agua por debajo de unos 15 °C (60 °F), una inmersión súbita puede ser mortal en un minuto. Aconseja aclimatarse poco a poco, controlar la respiración los primeros segundos, no ir solo, salir y calentarse pronto, y consultar al médico si hay cardiopatía o se toman betabloqueantes u otros fármacos que bajan tensión o pulso. <a href="https://www.heart.org/en/news/2022/12/09/youre-not-a-polar-bear-the-plunge-into-cold-water-comes-with-risks" target="_blank" rel="noopener">AHA</a>.</p>
 <p>${tag("mine")} Reglas del curso: entrada gradual, sin hiperventilar antes, nunca solo, sin hielo como práctica, salir ante temblor intenso o confusión. Una ducha que baja de tibia a fresca durante 20-30 segundos es un punto de partida razonable, con consulta previa si hay problemas cardiovasculares o de tensión.</p></div>
 ${cards(["bdC1"])}
 <h2>Caminar descalzo</h2>
 <div class="card"><p>${tag("mine")} Caminar descalzo suele hacerse para sentir los apoyos del pie (atención y propiocepción). No he verificado estudios sobre sus beneficios. Precauciones de sentido común: cortes y objetos, suelo helado y riesgo de congelación en invierno, más riesgo si hay diabetes o neuropatía (pérdida de sensibilidad). En invierno, calzado adecuado y tiempos cortos.</p></div>
 <h2>Respiración holotrópica</h2>
 <div class="callout warn"><b class="t">No forma parte del curso</b>${tag("seg")} Es una técnica de Grof de respiración acelerada con música que busca estados no ordinarios. Se hace con facilitador formado y con contraindicaciones (cardiopatías, epilepsia, embarazo, trastornos psiquiátricos graves y otras). No se guía en solitario. La eficacia terapéutica no está demostrada con ensayos sólidos.</div>
 ${cards(["g4","rc5"])}
 <h2>Mi música para practicar</h2>
 <div class="card"><h3>Pulsos binaurales</h3><p>${tag("trad")} Un pulso binaural aparece al oír con auriculares un tono distinto en cada oído; el cerebro percibe una pulsación con la diferencia de frecuencias. Se atribuye a que «arrastra» las ondas cerebrales hacia un estado (relajación, foco, sueño).</p>
 <p>${tag("no")} Una revisión sistemática de 14 estudios (muestras de 4 a 47 personas, casi todas jóvenes) halló 5 estudios a favor del arrastre de las ondas cerebrales, 8 en contra y 1 mixto, y concluyó que la cuestión no está resuelta; para beneficios cognitivos, la evidencia es inconsistente. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10198548" target="_blank" rel="noopener">Ingendoh y cols., PLoS One, 2023</a>. Una revisión narrativa de 2024 describe resultados mixtos que dependen de la frecuencia, la duración y el tono base, y afirma que ningún estudio comunicó efectos secundarios; recomienda mantener el volumen por debajo de 85 dB y que las personas con epilepsia consulten antes. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11367212/" target="_blank" rel="noopener">Mirmohamadi y cols., 2024</a>.</p>
 <p>${tag("mine")} Conclusión prudente: si te ayudan a relajarte o concentrarte, no hay un riesgo conocido siempre que el volumen sea bajo; pero no hay prueba de que cambien las ondas cerebrales ni sirven para «abrir» nada. No sustituyen a la respiración ni al movimiento. Existe un metaanálisis de 2018 (Garcia-Argibay) sobre cognición, ansiedad y dolor que <b>todavía no he leído</b>, así que no cito sus resultados.</p>
 <h3>Frecuencias «sanadoras» (432 Hz, 528 Hz, 7,83 Hz)</h3><p>${tag("no")} No he encontrado ensayos que respalden que una frecuencia concreta sane o «alinee». Si te gusta cómo suena, úsala como música; no como tratamiento.</p></div>
 <div class="card"><p>${tag("mine")} La música tranquila puede ayudar a relajarse (idea general, sin fuente contrastada aquí). Pega aquí enlaces de tus listas de Spotify u otra música; se guardan <b>solo en tu navegador</b>.</p>
 <ul>${lst||"<li><small>Aún no hay ninguna.</small></li>"}</ul>
 <div style="display:grid;gap:8px;grid-template-columns:1fr 1fr auto"><input type="url" id="mus-u" placeholder="https://open.spotify.com/…"><input type="text" id="mus-t" placeholder="Nombre y para qué (respiración, meditación…)"><button class="btn primary" id="mus-add">Añadir</button></div></div>
 ${SEG}`;
};
Q.hooks.push(()=>{
 const a=$("#mus-add"); if(a) a.onclick=()=>{const u=$("#mus-u").value.trim(),t=$("#mus-t").value.trim();if(!/^https?:\/\//.test(u))return alert("Pega un enlace que empiece por http");const s=Q.S;s[MUSICA_KEY]=s[MUSICA_KEY]||[];s[MUSICA_KEY].push({u,t});Q.save();Q.route()};
 $$("[data-delmus]").forEach(b=>b.onclick=()=>{Q.S[MUSICA_KEY].splice(+b.dataset.delmus,1);Q.save();Q.route()});
});

/* ---------- Canales y órganos ---------- */
const CAN=[
 ["Madera","Hígado · Vesícula biliar","Primavera","Ira, frustración","Viento","1-3 h (hígado) · 23-1 h (vesícula)","Xu (sonido del hígado)","Piezas 4 y 7 (mirada atrás, puños con mirada firme)","Verdes y ácidos suaves (hojas, brotes)"],
 ["Fuego","Corazón · Intestino delgado (y pericardio, triple calentador)","Verano","Alegría excesiva, ansiedad","Calor","11-13 h (corazón) · 13-15 h (i. delgado) · 19-21 h (pericardio) · 21-23 h (triple calentador)","He (corazón) · Xi (triple calentador)","Pieza 5 («quitar el fuego del corazón») y pieza 1 (triple calentador)","Rojos y amargos suaves"],
 ["Tierra","Bazo · Estómago","Final del verano","Preocupación, rumiación","Humedad","7-9 h (estómago) · 9-11 h (bazo)","Hu (bazo)","Pieza 3 («regula bazo y estómago»)","Cereales, calabaza, legumbres: sabores dulces naturales"],
 ["Metal","Pulmón · Intestino grueso","Otoño","Tristeza, duelo","Sequedad","3-5 h (pulmón) · 5-7 h (i. grueso)","Si (pulmón)","Pieza 2 («tirar del arco»: abre el pecho)","Blancos y picantes suaves"],
 ["Agua","Riñón · Vejiga","Invierno","Miedo","Frío","17-19 h (riñón) · 15-17 h (vejiga)","Chui (riñón)","Pieza 6 («reforzar riñones y cintura»)","Negros, algas, sabores salados suaves"]
];
P.canales=()=>`<div class="crumb">Entender</div><h1>🌿 Canales y órganos</h1>
 <p class="lead">El marco de la medicina china, ordenado por los cinco elementos, con los movimientos del curso y hábitos sencillos. Es un lenguaje tradicional para describir funciones, no anatomía.</p>
 ${callout("Cómo leer esta sección","En medicina china, «riñón», «hígado» o «corazón» son conceptos funcionales (con su emoción, estación y canal), no el órgano anatómico. Todo lo que sigue es "+"<b>tradición</b> ("+tag("trad")+") salvo que lo diga. Si algo te preocupa de tu salud, el camino es un profesional sanitario.","warn")}
 <div class="tw"><table><tr><th>Elemento</th><th>Órganos</th><th>Estación</th><th>Emoción</th><th>Clima</th><th>Hora «del reloj de órganos»</th><th>Sonido curativo</th><th>Baduanjin del curso</th><th>Alimentos (tradición)</th></tr>
 ${CAN.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?"<b>"+esc(c)+"</b>":esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>
 <p><small>Los sonidos curativos (Liu Zi Jue) y el reloj de órganos son prácticas tradicionales. Sin ensayos sólidos que respalden asociar una hora o una emoción con un órgano concreto.</small></p>
 <h2>Cómo usarlo sin complicarte</h2>
 <div class="grid"><div class="card"><h3>Con el Baduanjin</h3><p>${tag("trad")} Cada pieza tiene su «dirección» en el marco chino (ver <a href="#/baduanjin">piezas</a>). Úsalo como pista para recordar el movimiento, no como tratamiento.</p></div>
 <div class="card"><h3>Con tu estado del día</h3><p>${tag("mine")} Si estás irritable, haz la pieza 4 o 7 más lenta; con preocupación, pieza 3 y respiración abdominal; con cansancio, piezas 6 y 8. Es una guía de atención, no una prescripción.</p></div>
 <div class="card"><h3>Hábitos con respaldo general</h3><p>${tag("inv")} Dormir lo suficiente, salir a caminar al aire libre, luz por la mañana y moverse a diario son hábitos con respaldo general en salud. Encajan con cualquier elemento; ver <a href="#/alimentacion">Alimentación y plantas</a>.</p></div>
 <div class="card"><h3>Materiales de apoyo</h3><p>${tag("no")} Madera, pirita u ojo de tigre se usan en distintas tradiciones como ancla de atención o ambiente. No hay pruebas de efectos físicos. Si te ayudan a concentrarte, úsalos como objeto de atención.</p></div></div>
 <h2>Canales extraordinarios Du y Ren</h2><div class="card"><p>${tag("trad")} Du (espalda, asciende) y Ren (frente, desciende) forman la «órbita microcósmica». Es práctica avanzada de nei gong: no se trabaja en este curso sin profesor presencial. Ver <a href="#/mapa">Mapa</a>.</p></div>
 ${SEG}`;

/* ---------- Alimentación y plantas ---------- */
const PLANTAS=[
 ["Manzanilla","Matricaria chamomilla","Uso tradicional en molestias digestivas leves y resfriado; también boca y garganta.","Mayores de 12; consultar si dura más de 1 semana. Alergia a asteráceas.","🟡","Sí (EMA)"],
 ["Menta piperita","Mentha × piperita","Uso tradicional en indigestión y flatulencia.","Adultos y mayores de 4; consultar si empeora o pasa de 2 semanas. Puede empeorar el reflujo; cautela con cálculos biliares.","🟡","Sí (EMA)"],
 ["Jengibre","Zingiber officinale","Uso tradicional en mareo, molestias digestivas leves, apetito y resfriado. En polvo, hay respaldo clínico para náuseas por mareo.","No en menores de 18, ni en embarazo ni lactancia; alergia.","🟡","Sí (EMA)"],
 ["Valeriana","Valeriana officinalis","Uso tradicional en estrés leve y ayuda para dormir.","No en menores de 12, ni en embarazo ni lactancia; puede afectar a la conducción; consultar si pasa de 2 semanas.","🟡","Sí (EMA)"],
 ["Melisa","Melissa officinalis","Uso tradicional en estrés leve, sueño y molestias digestivas leves.","Mayores de 12; consultar si dura más de 2 semanas.","🟡","Parcial (EMA)"],
 ["Tomillo","Thymus vulgaris","Uso tradicional en la tos con flemas (no es una pauta para equilibrar minerales).","Mayores de 12; consultar si pasa de 1 semana. Alergia a labiadas.","🟡","Sí (EMA)"],
 ["Salvia","Salvia officinalis","Uso tradicional en irritación de boca y garganta.","Menores de 18: no establecido. Contiene tuyona: evitar en embarazo, lactancia y niños.","🟡","Parcial (EMA)"],
 ["Ortiga","Urtica dioica","Uso tradicional en molestias urinarias leves (aumenta la orina).","Mayores de 12; consultar si pasa de 1 semana; no si hay que limitar líquidos (corazón o riñón graves).","🟡","Sí (EMA)"],
 ["Regaliz (raíz)","Glycyrrhiza glabra","Digestivo y garganta; en medicina china se añade a muchas fórmulas.","Puede subir la tensión y bajar el potasio; evitar con hipertensión, riñón, hígado, diuréticos o corticoides y no tomarlo de forma continuada. Referencia: 100 mg/día de glicirricina.","🟡 · riesgo real","Sí (revisión 2023)"],
 ["Ginseng asiático","Panax ginseng","En medicina china tonifica el qi. Evidencia limitada en ensayos pequeños y cortos.","Insomnio frecuente; puede interferir con la coagulación y bajar la glucosa; no en embarazo; precaución con enfermedades autoinmunes. Hasta 6 meses parece seguro en general.","🟡","Sí (NCCIH)"],
 ["Astrágalo","Astragalus membranaceus","En medicina china tonifica el qi y las defensas. No hay evidencia suficiente fiable.","Evitar en enfermedades autoinmunes y con inmunosupresores; no en embarazo.","🟡/🔴","Sí (NCCIH)"],
 ["Tila","Tilia spp.","Uso tradicional para calmar y para la tos.","Por verificar.","🟡","No"],
 ["Hinojo","Foeniculum vulgare","Uso tradicional digestivo.","Por verificar.","🟡","No"],
 ["Diente de león","Taraxacum officinale","Uso tradicional digestivo y urinario («diurético»).","Por verificar (diuréticos, litio, riñón).","🟡","No"],
 ["Cola de caballo","Equisetum arvense","Uso tradicional urinario.","Por verificar.","🟡","No"],
 ["Hibisco","Hibiscus sabdariffa","Hay ensayos con efecto hipotensor modesto.","Con antihipertensivos y diuréticos.","🟡","No"],
 ["Espino albar","Crataegus","Uso tradicional cardiotónico leve.","No sustituye medicación cardiaca; consulta.","🟡","No"],
 ["Pasiflora","Passiflora incarnata","Uso tradicional en estrés leve y sueño.","Por verificar.","🟡","No"],
 ["Goji (baya)","Lycium barbarum","En medicina china nutre hígado y riñón y se asocia con los ojos.","Por verificar (se han descrito interacciones con anticoagulantes).","🟡/🔴","No"],
 ["Azufaifa (jujuba)","Ziziphus jujuba","En medicina china calma el espíritu y tonifica el bazo.","Por verificar.","🟡","No"],
 ["Crisantemo","Chrysanthemum morifolium","En medicina china se usa para «calor del hígado» y los ojos.","Alergia a asteráceas. Por verificar.","🟡","No"]
];
P.alimentacion=()=>`<div class="crumb">Entender</div><h1>🥗 Alimentación y plantas</h1>
 <p class="lead">Lo que suele preguntarse cuando se empieza a cuidar el cuerpo: sal, potasio, magnesio, proteína, infusiones. Con cifras de organismos oficiales y avisos claros.</p>
 ${callout("Importante","Esto es información educativa, no consejo médico. Si tomas medicación (sobre todo para tensión, corazón, diabetes, anticoagulantes o diuréticos), tienes enfermedad renal o hepática, estás embarazada o dando el pecho, consulta antes de cambiar la alimentación o tomar infusiones medicinales. No se dan dosis terapéuticas.","warn")}
 <h2>Una pregunta frecuente</h2>
 <div class="card"><p><b>¿Una infusión de salvia y tomillo equilibra sal, potasio, magnesio o proteína?</b></p><p>${tag("no")} No hay base para decirlo. Tomillo y salvia tienen usos tradicionales reconocidos por la EMA (tos con flemas e irritación de boca y garganta), no para regular minerales. Los minerales se ajustan con la dieta, el riñón y, cuando hace falta, el médico.</p></div>
 <h2>Cifras de referencia</h2>
 <div class="tw"><table><tr><th>Tema</th><th>Qué se recomienda</th><th>Cuidado</th><th>Fuente</th></tr>
 <tr><td><b>Sal / sodio</b></td><td>Menos de 2.000 mg de sodio al día (menos de 5 g de sal) en adultos. El exceso eleva la tensión arterial.</td><td>Con hipertensión o enfermedad renal, pauta individual.</td><td><a href="https://www.who.int/news-room/fact-sheets/detail/salt-reduction" target="_blank" rel="noopener">OMS</a></td></tr>
 <tr><td><b>Potasio</b></td><td>Ingesta adecuada: 3.400 mg/día (hombres) y 2.600 (mujeres). Ricos en potasio: legumbres, patata, plátano, frutos secos, albaricoque seco. Puede bajar algo la tensión.</td><td>Con enfermedad renal, IECA, ARA-II o diuréticos ahorradores de potasio hay riesgo de subirlo demasiado, incluso con dieta normal. Consulta antes de usar sal con potasio.</td><td><a href="https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/" target="_blank" rel="noopener">NIH-ODS</a></td></tr>
 <tr><td><b>Magnesio</b></td><td>400-420 mg/día en hombres adultos y 310-320 en mujeres (alimentos y suplementos). Ricos: semillas de calabaza, chía, almendras, espinacas, legumbres.</td><td>Tope de suplementos: 350 mg/día. Cuidado con riñón, algunos antibióticos y bifosfonatos; los diuréticos y los inhibidores de la bomba de protones alteran el magnesio.</td><td><a href="https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/" target="_blank" rel="noopener">NIH-ODS</a></td></tr>
 <tr><td><b>Proteína</b></td><td>Por verificar en EFSA y guías clínicas antes de dar cifras.</td><td>Bajarla por cuenta propia no es una buena idea: solo con indicación médica (por ejemplo, enfermedad renal).</td><td>Pendiente</td></tr></table></div>
 <h2>Infusiones y plantas de herbolario</h2>
 <p class="lead">Las que se encuentran con facilidad en un herbolario y las que valora la medicina china. «Verificado» significa que he leído la ficha oficial citada; las demás están por comprobar y se muestran solo con lo que dice la tradición.</p>
 <div class="tw"><table><tr><th>Planta</th><th>Uso tradicional</th><th>Precauciones y edad</th><th>Certeza</th><th>Verificado</th></tr>
 ${PLANTAS.map(p=>`<tr><td><b>${esc(p[0])}</b><br><small><i>${esc(p[1])}</i></small></td><td>${esc(p[2])}</td><td>${esc(p[3])}</td><td>${esc(p[4])}</td><td>${esc(p[5])}</td></tr>`).join("")}</table></div>
 <p><small>Fuentes: fichas de la EMA (<a href="https://www.ema.europa.eu/en/medicines/herbal/thymi-herba" target="_blank" rel="noopener">tomillo</a>, <a href="https://www.ema.europa.eu/en/medicines/herbal/matricariae-flos" target="_blank" rel="noopener">manzanilla</a>, <a href="https://www.ema.europa.eu/en/medicines/herbal/zingiberis-rhizoma" target="_blank" rel="noopener">jengibre</a>, <a href="https://www.ema.europa.eu/en/medicines/herbal/valerianae-radix" target="_blank" rel="noopener">valeriana</a>), <a href="https://www.nccih.nih.gov/health/asian-ginseng" target="_blank" rel="noopener">NCCIH ginseng</a>, <a href="https://www.nccih.nih.gov/health/astragalus" target="_blank" rel="noopener">NCCIH astrágalo</a> y <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10537237/" target="_blank" rel="noopener">revisión sobre regaliz</a>.</small></p>
 <div class="callout warn"><b class="t">Interacciones y embarazo</b>Una planta «natural» no es inocua: puede interactuar con medicamentos y no todas son seguras en el embarazo, la lactancia o la infancia. Pregunta al farmacéutico o al médico.</div>
 <h2>Cuidar el cuerpo con la alimentación</h2>
 <div class="card"><p>${tag("trad")} La medicina china ordena los alimentos por sabor, temperatura y órgano (ver <a href="#/canales">Canales y órganos</a>). ${tag("mine")} Una pauta práctica y prudente: comida real, legumbres, verduras, frutos secos, poca sal, agua y comer despacio, con atención. Para cambios importantes (por ejemplo, por dolor de espalda o deporte), mejor con un profesional de la nutrición.</p></div>
 <h2>Pendiente</h2><p><small>Proteína, tila, hinojo, diente de león, cola de caballo, hibisco, espino albar, pasiflora, goji, azufaifa y crisantemo: verificar en fuentes oficiales antes de decir más.</small></p>`;

/* ---------- Mapa: fichas por centro ---------- */
window.FICHA_MAPA={
 c1:{para:"Sentir apoyo, estabilidad y arraigo.",como:"De pie, 2-3 minutos: peso repartido por la planta del pie, rodillas sueltas, suelo pélvico relajado, respiración natural. Se relaciona con las piezas 6 y 8 del Baduanjin.",ben:"Tradición: seguridad y arraigo. Lo observable: más conciencia de los apoyos. No hay estudios de este centro.",pre:"No contraigas ni retengas el aire. Con molestias de rodilla o suelo pélvico, rango pequeño."},
 c2:{para:"Soltar la cadera y la zona lumbar; fluidez.",como:"Balanceos suaves de cadera y pelvis, 2 minutos, con las piezas 5 y 6 del Baduanjin.",ben:"Tradición: fluidez emocional y creativa. Lo observable: movilidad suave de cadera.",pre:"Con dolor lumbar, movimientos cortos y lentos; si aparece dolor agudo, para."},
 c3:{para:"Sentir el centro del cuerpo, la digestión y la determinación.",como:"Mano en el abdomen, respiración natural 3 minutos; pieza 3 del Baduanjin («bazo y estómago»).",ben:"Tradición: voluntad y buena digestión. Lo observable: calma al respirar con el abdomen suelto.",pre:"No practiques tras una comida copiosa. Sin forzar el abdomen."},
 c4:{para:"Abrir el pecho, calmar y sentir los vínculos.",como:"Pieza 2 (arco) y 1 (levantar el cielo): 3 repeticiones y 2 minutos de respiración tranquila con las manos sobre el pecho.",ben:"Tradición: compasión y calma. Lo observable: relajación de hombros y respiración más amplia.",pre:"Opresión en el pecho, palpitaciones o falta de aire: para y consulta."},
 c5:{para:"Soltar tensión del cuello y de la garganta; expresión.",como:"Pieza 4 (mirar atrás) con giro corto; 1 minuto de exhalar tarareando suave.",ben:"Tradición: comunicación. Lo observable: menos tensión cervical.",pre:"No presiones la garganta ni fuerces el giro del cuello; mareo o dolor de cuello: para."},
 c6:{para:"Claridad y atención serena; «visión interior» en la tradición.",como:"Ojos suaves o cerrados, atención amplia a la frente sin fruncir, 2 minutos, al final de una sesión de qigong.",ben:"Tradición: intuición y visión interior. Lo observable: relajar la frente y la mirada. No hay prueba de efectos especiales.",pre:"No fijes la mirada ni presiones el entrecejo; no busques luces o visiones. Dolor de cabeza, mareo o ansiedad: para. Ver <a href=\"#/profundizar/pineal\">pineal</a>."},
 c7:{para:"Sensación de amplitud y alineación de la postura.",como:"Postura de pie con «cabeza suspendida de un hilo», 2 minutos, respiración natural.",ben:"Tradición: conciencia expandida. Lo observable: mejor alineación y menos tensión en el cuello.",pre:"Sin forzar la atención ni prolongar la práctica de noche si te quita el sueño."},
 d1:{para:"Es el centro del qigong: asentar el cuerpo y la respiración.",como:"Respiración abdominal natural, mano bajo el ombligo, 3-5 minutos.",ben:"Tradición: base de la energía vital. Lo observable: calma y respiración más lenta.",pre:"Sin retener ni forzar el abdomen. Sin sensación concreta que buscar."},
 d2:{para:"Asociado a la respiración y a las emociones.",como:"Atención al centro del pecho al inhalar suave; 2-3 minutos.",ben:"Tradición: equilibrio emocional. Lo observable: calma al respirar con atención.",pre:"Opresión o palpitaciones: para y consulta."},
 d3:{para:"Asociado a la mente y a la visión interior; práctica avanzada.",como:"Solo atención suave a la cabeza como parte de la postura de pie; cualquier trabajo profundo, con profesor presencial.",ben:"Tradición: claridad mental.",pre:"No fuerces la concentración ni la imaginación: según la tradición, es donde más desviaciones se describen."}
};
window.fichaMapa=id=>{const f=window.FICHA_MAPA[id];if(!f)return "";return `<hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><h4>Para qué atender aquí</h4><p>${f.para}</p><h4>Cómo</h4><p>${f.como}</p><h4>Beneficios</h4><p>${f.ben}</p><h4>Precauciones</h4><p>${f.pre}</p>`};


/* ---------- Recursos contrastados ---------- */
const REC=[
 ["Efectos adversos de la meditación en programas de mindfulness","Britton et al., Clinical Psychological Science, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8845498","Estudio con 96 personas tras un programa de 8 semanas. La mayoría notó algún efecto no previsto y una parte, efectos negativos; en una minoría fueron duraderos. Aparecen ansiedad, disociación, insomnio o embotamiento emocional.","Preguntar por efectos concretos (no solo «¿cómo te va?»); tomar en serio la disociación o el insomnio como señal para parar o bajar la práctica; sesiones cortas.","Muestra pequeña, recuerdo retrospectivo y seguimiento corto; no vale para estimar riesgos reales en la población.","inv"],
 ["Activación voluntaria del sistema simpático y respuesta inmune","Kox et al., PNAS, 2014","https://pmc.ncbi.nlm.nih.gov/articles/PMC4034215","12 voluntarios entrenados con el método Wim Hof frente a 12 sin entrenar, tras una dosis de endotoxina: los entrenados tuvieron menos citocinas inflamatorias y menos síntomas, y más adrenalina.","Solo como contexto de por qué interesa el método. Un solo estudio, pequeño, solo hombres sanos y sin saber qué componente (respiración, frío, actitud) actúa.","Muestra mínima, endotoxina en laboratorio; no es tratamiento ni demuestra beneficio en enfermedad.","inv"],
 ["Baduanjin: revisión sistemática y metaanálisis de ensayos","Zou et al., Evid Based Complement Alternat Med, 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5359459","19 ensayos con 1.535 adultos. Efectos favorables en calidad de vida, sueño, equilibrio, fuerza de agarre, flexibilidad de tronco, tensión arterial y pulso en reposo; resto, poco claro.","Respalda practicar la forma del curso para sueño, equilibrio y calidad de vida, con expectativas moderadas.","Pocos estudios por variable, poblaciones mezcladas, evaluadores sin ciego en varios y solo dos con seguimiento.","inv"],
 ["Respiración lenta: correlatos psicofisiológicos","Zaccaro et al., Frontiers in Human Neuroscience, 2018","https://pmc.ncbi.nlm.nih.gov/articles/PMC6137615","Revisión de 15 estudios: respirar por debajo de unas 10 veces por minuto tiende a aumentar la variabilidad cardiaca y se asocia con más relajación y menos ansiedad, sobre todo hacia 6 por minuto.","Respaldo para la respiración nasal, lenta y suave del curso, sin retener.","Técnicas muy distintas, muestras pequeñas y sin ciego; muchas mediciones se hicieron durante la respiración, no después.","inv"],
 ["Suspiro cíclico, respiración en caja y respiración con hiperventilación frente a mindfulness","Balban et al., Cell Reports Medicine, 2023","https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947","108 personas, 5 minutos al día durante 28 días. La respiración (sobre todo el suspiro cíclico) mejoró el ánimo algo más que meditar, y bajó la frecuencia respiratoria. No cambió la variabilidad cardiaca ni el sueño.","Idea práctica segura: exhalación larga y suave, unos minutos al día. El grupo con hiperventilación y retención no se enseña aquí.","A distancia, 4 semanas, sin seguimiento, adherencia autodeclarada, autores lo llaman exploratorio.","inv"],
 ["Método Wim Hof: revisión sistemática","Almahayni y Hammond, PLoS One, 2024","https://pmc.ncbi.nlm.nih.gov/articles/PMC10936795","Reúne los ensayos del método; calidad muy baja, muestras pequeñas; efecto más consistente sobre inflamación; resultados mixtos en ánimo y rendimiento. Señala que Wim Hof participó en algunos estudios.","Fuente de la página de Wim Hof y frío. No se copian los pasos del protocolo.","Calidad muy baja, sesgo de selección y posible conflicto de interés.","inv"],
 ["Pranayama en trastornos mentales: revisión y metaanálisis","Mütze, Mitzinger y Haller, Frontiers in Psychiatry, 2025","https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1616996/full","Seis ensayos con 517 pacientes (estrés postraumático, depresión y mixtos). Los autores señalan que los efectos adversos fueron más frecuentes con respiración rápida que con lenta, y que no debe sustituir a los tratamientos habituales.","Apoya la regla del curso: lenta mejor que rápida; si hay un problema de salud mental, es complemento, no tratamiento.","Pocos pacientes y riesgo de sesgo alto en cuatro de seis ensayos.","inv"],
 ["A simple way to break a bad habit (charla TED)","Judson Brewer, TEDMED 2015 · transcripción completa leída en ted.com","https://www.ted.com/talks/judson_brewer_a_simple_way_to_break_a_bad_habit","Propone usar el aprendizaje por recompensa a favor de la práctica: en vez de forzar la atención, ser curioso con lo que se siente (cosquilleo, tensión, inquietud) cuando aparece un impulso. La curiosidad es agradable por sí misma y los impulsos se vuelven sensaciones que vienen y van. Cita sus estudios (dejar de fumar, red neuronal por defecto).","Un ejercicio simple de atención: ante un impulso, nombrar las sensaciones del cuerpo con curiosidad, sin pelearse. Encaja con la regla de no forzar. Comprueba lo de «el doble de eficaz» antes de repetirlo: es una afirmación de la charla sobre su propio ensayo.","Es divulgación de 9 minutos; el ensayo citado es del propio autor y los datos de seguimiento hay que mirarlos en el artículo original (Drug and Alcohol Dependence, 2011).","trad"],
 ["Los riesgos ocultos de la meditación (entrevista)","Willoughby Britton con Tim Ferriss, 2023 · transcripción leída (alrededor del 85-90 %)","https://tim.blog/2023/11/23/dr-willoughby-britton-transcript/","Cuenta qué se sabe y qué no de los efectos adversos: señales de aviso (no dormir, no comer, disociación, cambios visuales, pérdida de emociones), riesgo mayor con retiros muy intensos y sin movimiento, y que no se puede filtrar el riesgo por historial. Marca ella misma lo que es hipótesis o experiencia personal.","Aprender tus «luces de aviso», empezar con prácticas cortas, alternar con movimiento (el qigong sirve) y reducir la práctica ante insomnio o disociación. Los datos de frecuencia salen de estudios propios; no los tomes como cifras de la población.","Entrevista larga con un divulgador; la dieta, el modelo de disociación y los indicadores de calor son ideas sin estudio, como ella reconoce.","trad"],
 ["Cuando la meditación causa daño (podcast Mind & Life)","Willoughby Britton, Mind & Life Institute, 2021 · transcripción completa leída","https://podcast.mindandlife.org/wp-content/uploads/2021/10/WilloughbyBritton_transcript.pdf","Lista los efectos que ha visto (ansiedad, disociación, insomnio, hipersensibilidad, embotamiento) y qué ignora (frecuencia real, mecanismos). Recomienda preguntar por efectos concretos y en privado, y no tratar la angustia como «parte del camino».","Pregúntate si la práctica te sirve a ti y a tus metas; habla con un profesional si algo no mejora. Útil para el aviso de la sección Meditar y profundizar.","Las cifras de otros estudios (por ejemplo, 49 % y 10 % en una muestra nacional) las cita ella; sin contrastar. Los mecanismos son hipótesis suyas.","trad"]
];
P.recursos=()=>`<div class="crumb">Contrastar</div><h1>🔎 Recursos contrastados</h1>
 <p class="lead">Fuentes que he leído para completar el curso (10), con lo que aportan y sus límites. Cada una dice qué se leyó de verdad. Los estudios de aquí son los que respaldan lo que se afirma en otras páginas.</p>
 ${callout("Cómo se elige","Prefiero revisiones y ensayos con texto abierto, y desconfío de vídeos con titulares exagerados. Las visualizaciones y los «me gusta» miden alcance, no calidad. Solo cuenta lo que se cita y se puede comprobar.","gold")}
 ${REC.map(r=>`<details class="xm-card"><summary><b>${esc(r[0])}</b> ${tag(r[6])}</summary><p><small>${esc(r[1])} · <a href="${esc(r[2])}" target="_blank" rel="noopener">abrir fuente</a></small></p><p><b>Qué aporta.</b> ${esc(r[3])}</p><p><b>Para el curso.</b> ${esc(r[4])}</p><p><b>Límites.</b> ${esc(r[5])}</p></details>`).join("")}
 <h2>Vídeos candidatos</h2>
 <div class="card"><p>${tag("mine")} Vídeos que he localizado, de los que <b>todavía no he leído la transcripción</b>: no los doy por analizados. Se marcan en tu hoja de control del plan de estudio.</p>
 <ul><li>Willoughby Britton con Scott Carney (1 h 25): titular sensacionalista; sin leer.</li><li>Teresa Menchén, «Baduanjin – Las 8 piezas del brocado de seda»: sigue la versión de la Asociación China de Qigong, la del curso.</li></ul></div>
 ${SEG}`;



/* ---------- Respiración básica ---------- */
P.respirar=()=>`<div class="crumb">Practicar</div><h1>🌬️ Respiración básica</h1>
 <p class="lead">Tipos de respiración suave, para qué sirven, cuánto tiempo y cómo progresar. Todo sin retener el aire ni forzar.</p>
 ${LEYENDA}
 <h2>Qué dice la investigación</h2>
 <div class="card"><p>${tag("inv")} Una revisión narrativa define respiración lenta como 4 a 10 respiraciones por minuto (lo habitual en adultos es 10-20). Hacia 6 por minuto se describen la mayor variabilidad cardiaca y sensibilidad del barorreflejo, aunque el punto óptimo varía de una persona a otra; varios estudios hallaron menor tensión media. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5709795" target="_blank" rel="noopener">Russo y cols., Breathe, 2017</a>. Aviso de los autores: los efectos a largo plazo están poco estudiados, y si se baja el ritmo sin aumentar el volumen puede subir el CO₂, es decir, que importa respirar sin quedarse corto.</p>
 <p>${tag("inv")} Una revisión de la respiración diafragmática (10 revisiones sistemáticas y 15 ensayos) concluye que puede reducir el estrés fisiológico y psicológico, con tiempos de 4 a 8 segundos por fase, estudios de 4 a 6 semanas (algunos de 8 semanas a 6 meses) y calidad de evidencia en general pobre. Puede empeorar la falta de aire en EPOC grave. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7602530" target="_blank" rel="noopener">Hamasaki, Medicines, 2020</a>.</p>
 <p>${tag("inv")} Más estudios en <a href="#/recursos">Recursos contrastados</a> (Zaccaro 2018, Balban 2023, Mütze 2025).</p></div>
 <h2>Cuatro formas suaves</h2>
 <div class="grid">
 <div class="card"><h3>1. Respiración natural atenta</h3><p><b>Para qué:</b> aprender a notar sin cambiar. <b>Cómo:</b> sentado o tumbado, atención al aire en la nariz o al abdomen, sin modificarlo. <b>Tiempo:</b> 3-5 minutos. ${tag("mine")}</p></div>
 <div class="card"><h3>2. Abdominal (diafragmática)</h3><p><b>Para qué:</b> soltar tensión y bajar el ritmo. <b>Cómo:</b> una mano en el abdomen y otra en el pecho; al inhalar por la nariz se mueve más el abdomen; exhalar sin vaciar del todo. <b>Tiempo:</b> 5 minutos, 1-2 veces al día. ${tag("inv")} (calidad de evidencia pobre)</p></div>
 <div class="card"><h3>3. Lenta con exhalación algo más larga</h3><p><b>Para qué:</b> calma. <b>Cómo:</b> por la nariz, unos 4 segundos inhalando y 5-6 exhalando, sin esfuerzo. Si notas mareo, hormigueo o ansia de aire, vuelve a tu ritmo natural. No hace falta llegar a 6 por minuto. <b>Tiempo:</b> 3-5 minutos. ${tag("inv")}</p></div>
 <div class="card"><h3>4. Suspiro cíclico</h3><p><b>Para qué:</b> bajar la activación en pocos minutos. <b>Cómo (descripción general, no he verificado el protocolo exacto del estudio):</b> una inhalación por la nariz, un pequeño sorbo extra de aire y una exhalación larga y suave. Sin retener. <b>Tiempo:</b> 5 minutos al día; el ensayo duró 28 días. ${tag("inv")} (exploratorio)</p></div></div>
 <h2>Cómo progresar</h2>
 <div class="card"><ol><li>Semanas 1-2: natural atenta y abdominal, 3-5 minutos al día, después de la sesión de movimiento.</li><li>Semanas 3-4: añadir la lenta con exhalación más larga.</li><li>Cuando te resulte cómoda, probar el suspiro cíclico.</li><li>Sube el tiempo, no la intensidad. Si algo te resulta incómodo, vuelve al paso anterior.</li></ol><p>${tag("mine")} Es una pauta mía de progresión prudente; las revisiones no fijan tiempos exactos.</p></div>
 <div class="callout warn"><b class="t">Cuándo parar</b>Mareo, hormigueo, opresión en el pecho o falta de aire: respira natural y para. Con asma, EPOC, problemas cardiacos, embarazo o ansiedad intensa que empeora al fijarte en la respiración, consulta antes. No se retiene el aire ni se respira rápido y profundo en este curso.</div>
 <div class="pager"><a href="#/breathwork">Wim Hof, frío y música →</a><a href="#/respiracion">Respiración y presencia</a></div>${SEG}`;

/* ---------- Bitácora de investigación ---------- */
const BIT=[
 // [fecha, tipo, fuente, enlace, leído de verdad, qué se sacó, pendiente / siguiente]
 ["26-dic","Estudio","Britton y cols. 2021, efectos adversos de la meditación","https://pmc.ncbi.nlm.nih.gov/articles/PMC8845498","Texto abierto por extracción automática (~100.000 de 120.000 caracteres)","Señales de aviso y regla de empezar corto","Contrastar con la revisión de Farias 2020 (no abierta)"],
 ["26-dic","Estudio","Kox y cols. 2014, método Wim Hof y respuesta inmune","https://pmc.ncbi.nlm.nih.gov/articles/PMC4034215","Texto abierto por extracción automática","Qué midió y sus límites (12 frente a 12 hombres sanos)","Buscar estudios de seguimiento"],
 ["26-dic","Revisión","Zou y cols. 2017, Baduanjin (19 ensayos)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5359459","Texto abierto por extracción automática","Resultados favorables en sueño, equilibrio y tensión; límites","Revisiones más recientes (dolor, EPOC)"],
 ["26-dic","Revisión","Zaccaro y cols. 2018, respiración lenta","https://pmc.ncbi.nlm.nih.gov/articles/PMC6137615","Texto abierto por extracción automática","Respiración por debajo de ~10/min y variabilidad cardiaca","Metaanálisis más recientes"],
 ["26-dic","Ensayo","Balban y cols. 2023, suspiro cíclico","https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947","Texto abierto por extracción automática","Cinco minutos al día durante 28 días; límites","Replicaciones"],
 ["26-dic","Revisión","Almahayni y Hammond 2024, método Wim Hof","https://pmc.ncbi.nlm.nih.gov/articles/PMC10936795","Parcial (~100.000 de 120.000 caracteres)","Calidad muy baja, inflamación más consistente","Leer el resto sobre efectos adversos"],
 ["26-dic","Revisión","Mütze y cols. 2025, pranayama en salud mental","https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1616996/full","Solo el resumen extraído de la página","Efectos adversos más frecuentes con respiración rápida","Leer el texto completo"],
 ["26-dic","Vídeo (charla)","Judson Brewer, TED «A simple way to break a bad habit»","https://www.ted.com/talks/judson_brewer_a_simple_way_to_break_a_bad_habit","Transcripción completa en ted.com. No he visto el vídeo con imagen","Ejercicio de curiosidad ante un impulso","Contrastar «el doble de eficaz» con su artículo de 2011"],
 ["26-dic","Entrevista","Willoughby Britton con Tim Ferriss (2023)","https://tim.blog/2023/11/23/dr-willoughby-britton-transcript/","Transcripción escrita, ~85-90 %. No he visto el vídeo","Señales de aviso y riesgo de retiros intensos","Leer el tramo final (no esencial)"],
 ["26-dic","Podcast","Willoughby Britton, Mind & Life Institute (2021)","https://podcast.mindandlife.org/wp-content/uploads/2021/10/WilloughbyBritton_transcript.pdf","Transcripción en PDF completa. No he visto el vídeo","Qué se sabe y qué no de los efectos adversos","—"],
 ["26-dic","Revisión","Russo y cols. 2017, fisiología de la respiración lenta","https://pmc.ncbi.nlm.nih.gov/articles/PMC5709795","Texto abierto por extracción automática (~100.000 de 120.000 caracteres; referencias 1-80)","Definición de respiración lenta, ritmo hacia 6/min, aviso sobre CO₂","Estudios de práctica sostenida (escasos)"],
 ["26-dic","Revisión","Hamasaki 2020, respiración diafragmática","https://pmc.ncbi.nlm.nih.gov/articles/PMC7602530","Texto abierto por extracción automática (~100.000 caracteres)","Tiempos de 4-8 s por fase, estudios de 4-6 semanas, calidad pobre","Leer la revisión de Hopper 2019 (PubMed no abre)"],
 ["26-dic","Revisión","Ingendoh y cols. 2023, pulsos binaurales (14 estudios)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10198548","Texto abierto por extracción automática (~100.000 caracteres)","Resultado dividido: 5 a favor, 8 en contra, 1 mixto","Leer el metaanálisis de 2018 (Garcia-Argibay)"],
 ["26-dic","Revisión","Mirmohamadi y cols. 2024, pulsos binaurales","https://pmc.ncbi.nlm.nih.gov/articles/PMC11367212/","Texto abierto por extracción automática (parcial)","Volumen bajo y consulta ante epilepsia","—"],
 ["26-dic","Guía oficial","OMS: reducir sal, lumbalgia crónica","https://www.who.int/news-room/fact-sheets/detail/salt-reduction","Páginas oficiales leídas","Menos de 2.000 mg de sodio al día; guía de dolor lumbar","—"],
 ["26-dic","Fichas oficiales","NIH-ODS potasio y magnesio; EMA (manzanilla, menta, jengibre, valeriana, melisa, tomillo, salvia, ortiga); NCCIH ginseng y astrágalo; revisión de regaliz","https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/","Fichas leídas por extracción automática","Cifras y precauciones de la página de Alimentación y plantas","Proteína, tila, hinojo, goji, etc. sin verificar"],
 ["26-dic","Estudio","Revisión de natación en agua fría (2020) y AHA sobre inmersión en agua fría","https://www.heart.org/en/news/2022/12/09/youre-not-a-polar-bear-the-plunge-into-cold-water-comes-with-risks","Resúmenes leídos","Riesgos y reglas del frío","—"],
 ["26-dic","Vídeo (búsquedas)","Resultados de YouTube sobre Brewer, Britton y Baduanjin","https://www.youtube.com/","SOLO la página de resultados (título, canal, vistas, capítulos)","Lista de candidatos","Transcripciones: Carney (382 K), Teresa Menchén (versión CHQA), Shaolin Temple Europe"],
 ["26-dic","Estudio","Farias y cols. 2020, efectos adversos en meditación","https://pubmed.ncbi.nlm.nih.gov/32820538/","NO LEÍDO: PubMed pidió comprobación humana","—","Leerlo por otra vía"],
 ["26-dic","Web oficial","NCCIH: taichi y qigong en profundidad","https://www.nccih.nih.gov/health/tai-chi-and-qigong-in-depth","NO LEÍDO: error de acceso","—","Reintentar o leerlo a mano"]
];
P.bitacora=()=>`<div class="crumb">Contrastar</div><h1>🧭 Bitácora de investigación</h1>
 <p class="lead">Aquí se ve qué fuentes he consultado, qué leí o vi de verdad y qué falta. Se actualiza con cada tanda. Lo que dice «no leído» no cuenta como analizado.</p>
 ${callout("Reglas","Las visualizaciones miden alcance, no calidad. «Extracción automática» significa que una herramienta me devolvió el texto de la página; en artículos largos, solo la primera parte. Nada de lo que esté aquí se da por verificado si no figura como leído.","gold")}
 <h2>Siguiente tanda</h2><div class="card"><ol><li>✓ Hecha: respiración básica (página «Respiración básica»).</li><li>Wim Hof y frío: efectos adversos y más estudios.</li><li>Pulsos binaurales: leer el metaanálisis de 2018.</li><li>Grof y respiración holotrópica: buscar fuentes (el libro específico no está disponible).</li></ol></div>
 <h2>Fuentes (${BIT.length})</h2>
 <div class="tw"><table><tr><th>Fecha</th><th>Tipo</th><th>Fuente</th><th>Qué se leyó o vio de verdad</th><th>Qué se sacó</th><th>Pendiente / siguiente</th></tr>
 ${BIT.map(b=>`<tr><td>${esc(b[0])}</td><td>${esc(b[1])}</td><td><a href="${esc(b[3])}" target="_blank" rel="noopener">${esc(b[2])}</a></td><td>${esc(b[4])}</td><td>${esc(b[5])}</td><td>${esc(b[6])}</td></tr>`).join("")}</table></div>
 <h2>Libros de Xamanik</h2><p>Lectura parcial de cada uno; el detalle está en «Meditar y profundizar» y en la hoja del plan de estudio. El archivo de McGilchrist está roto y no se leyó.</p>`;

/* ---------- avisos cruzados, navegación y fuentes ---------- */
const resp=P.respiracion;
P.respiracion=(a)=>resp(a)+`<div class="callout violet"><b class="t">Más</b>Wim Hof, frío, música y respiración holotrópica (con sus riesgos): <a href="#/breathwork">Respiración, Wim Hof y frío</a>.</div>`;
Q.NAV.push(["Profundizar",[["#/profundizar","Meditar y profundizar","🔭"],["#/suenos","Sueños","🌙"],["#/sentir","El cuerpo que siente","🫀"],["#/canales","Canales y órganos","🌿"],["#/alimentacion","Alimentación y plantas","🥗"],["#/respirar","Respiración básica","🌬️"],["#/breathwork","Respiración, Wim Hof y frío","🌬️"],["#/recursos","Recursos contrastados","🔎"],["#/bitacora","Bitácora de investigación","🧭"]]]);
if(window.LIBROS) window.LIBROS.push("Lectura parcial para «Meditar y profundizar»: Castaneda (13 libros), Grof, Grinberg, Eliade, Jung y colaboradores (El hombre y sus símbolos), Bardon, Wilber, Nisargadatta, Ramana Maharshi, Watts, Gibran, Singer, Damasio, Metzinger, Brewer, Newberg y Waldman, Hadot y otros ensayos de filosofía.");
})();
