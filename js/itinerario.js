/* Itinerario del curso: origen, etapas numeradas, «estás aquí» y unidades con noche y mañana.
   Solo la unidad 1 está escrita (muestra para revisar); las demás figuran como «por escribir». */
(function(){
const Q=window.QG,P=Q.PAGES,tag=Q.tag,callout=Q.callout,esc=Q.esc;
const words=h=>h.replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length;
const mins=h=>Math.max(1,Math.round(words(h)/200));

/* ---------- itinerario ---------- */
const ETAPAS=[
 {n:1,t:"Parar y notar",d:"El cuerpo y la respiración natural como punto de partida.",u:[{id:"u1",t:"Unidad 1 · Parar y notar",ok:true}]},
 {n:2,t:"El cuerpo en pie",d:"Peso, suelo, pelvis y columna; la postura base de todo el qigong.",u:[{id:"u2",t:"Unidad 2 · Estar de pie"},{id:"u3",t:"Unidad 3 · Soltar la pelvis (kua)"}]},
 {n:3,t:"Primeras piezas del Baduanjin",d:"Dos movimientos, despacio, con su respiración natural.",u:[{id:"u4",t:"Unidad 4 · Sostener el cielo"},{id:"u5",t:"Unidad 5 · Tensar el arco"}]},
 {n:4,t:"Baduanjin completo",d:"Las ocho piezas encadenadas y una sesión corta propia.",u:[{id:"u6",t:"Unidades 6 a 9 · Piezas 3 a 8"}]},
 {n:5,t:"Qué dice la tradición del cuerpo",d:"Qi, dantian y canales como mapa, con su certeza etiquetada.",u:[{id:"u10",t:"Unidades 10 a 12 · Qi, canales y órganos"}]},
 {n:6,t:"Atención, sueño y mente",d:"Meditación suave, sueño y qué dice la neurociencia.",u:[{id:"u13",t:"Unidades 13 a 16 · Atención y sueño"}]},
 {n:7,t:"Criterio y seguridad",d:"Cómo juzgar vídeos, maestros y promesas; riesgos reales.",u:[{id:"u17",t:"Unidades 17 y 18 · Criterio y riesgos"}]},
 {n:8,t:"Profundizar y Yijinjing",d:"Jung, Grof, Castaneda y otros, con avisos, y las 12 formas del Yijinjing.",u:[{id:"u19",t:"Unidades 19 en adelante"}]}
];
const prog=()=>{const S=Q.S;S.it=S.it||{};return S.it};
const done=(u,p)=>!!(prog()[u]&&prog()[u][p]);
const unitDone=u=>done(u,"noche")&&done(u,"manana");
const aqui=()=>{for(const e of ETAPAS){for(const u of e.u){if(u.ok&&!unitDone(u.id))return {e,u}}}return null};

/* ---------- Unidad 1: texto ---------- */
const U1_NOCHE=`
<p>Casi todo el mundo empieza un curso como este por lo vistoso: los movimientos, el qi, los chakras. Este curso empieza por algo menos vistoso y más útil: <b>parar y notar</b>. Notar qué siente el cuerpo ahora mismo, y cómo respiras cuando nadie te dice cómo respirar.</p>
<p>La razón es práctica. Todo lo que viene después (el Baduanjin, la meditación, los sueños) se apoya en una habilidad: <b>darte cuenta de lo que pasa mientras pasa</b>. Si esa habilidad está floja, el movimiento se vuelve gimnasia con prisa y la meditación se vuelve una pelea con tu cabeza. Si está firme, casi cualquier práctica rinde más.</p>
<h2>Qué es «notar», y qué no</h2>
<p>Notar no es relajarte a la fuerza, ni vaciar la mente, ni respirar «bien». Es mirar con curiosidad, como quien mira una nube: el pecho sube, la mandíbula está apretada, hay un cosquilleo en las manos, la cabeza repite una frase. No hace falta cambiar nada. A veces notar ya basta para que algo se suavice, y a veces no; las dos cosas son normales.</p>
<p>Una diferencia útil: <b>curiosidad frente a ansia</b>. Cuando algo incómodo aparece, el reflejo es pelear o huir. Probar a preguntarte con interés «¿qué se siente exactamente?» cambia el tono. Es una idea que repiten autores muy distintos sobre la atención plena. ${tag("trad")} Tiene apoyo en estudios pequeños de hábitos y ansia, pero no es una cura de nada.</p>
<h2>La respiración, sin tocarla</h2>
<p>La respiración es el ancla más cómoda porque siempre está contigo y se mueve sola. Para empezar, <b>no la cambies</b>: solo mira dónde la sientes (la nariz, el pecho, el abdomen) y si es corta o larga, rápida o lenta. Notarás que, al mirarla, tiende a volverse un poco más lenta sin que hagas nada. Eso es normal.</p>
<p>Cuando quieras probar algo más, la propuesta más segura es <b>alargar un poco la exhalación</b>, sin esfuerzo y sin retener el aire en ningún momento: por la nariz, inhalas unos cuatro segundos y sueltas el aire en cinco o seis, como empañando un cristal con la boca cerrada. Si notas mareo, hormigueo o ansia de aire, vuelve a tu ritmo natural: no hace falta forzar nada.</p>
<h2>Qué dice la investigación (y qué no)</h2>
<p>${tag("inv")} Las revisiones de respiración lenta, hacia unas 6 por minuto, describen más variabilidad cardiaca y una sensación de calma; son muestras pequeñas y con límites, no una prueba de que cure ninguna enfermedad. La respiración sola, además, rinde menos que combinarla con relajar el cuerpo.</p>
<p>Sobre el <b>sueño</b>, que es lo que más nos interesa de noche, la evidencia es modesta pero real. Un ensayo con 49 adultos mayores con sueño alterado comparó seis semanas de práctica de atención plena con un programa de higiene del sueño: la calidad del sueño mejoró más con la atención plena a corto plazo ${tag("inv")}. Una revisión posterior de 18 ensayos (1.654 personas) concluye que, frente a controles que solo ocupan tiempo, la atención plena mejora algo la calidad del sueño, pero <b>frente a tratamientos del insomnio con respaldo no se ve ventaja</b>, y los propios autores la llaman preliminar.</p>
<p>Lo que no se puede decir: que «reprograme» el cerebro, que cure el insomnio crónico ni que sustituya a un médico. ${tag("no")} Si llevas semanas durmiendo mal, ronquidos fuertes con pausas, o tristeza persistente, consulta a un profesional.</p>
<h2>Cómo suele ir, de verdad</h2>
<p>Te sientas o te tumbas, decides notar la respiración y, a los diez segundos, estás pensando en la compra, en un mensaje pendiente o en lo mal que lo estás haciendo. Eso no es un fallo: es el material de trabajo. La práctica no consiste en no distraerse, sino en <b>darte cuenta de que te has ido y volver</b>, una vez, otra vez y otra. Cada regreso es una repetición, como levantar una pesa. Quien se distrae treinta veces y vuelve treinta veces ha practicado mucho más que quien «se concentró» por casualidad.</p>
<h2>Tres malentendidos frecuentes</h2>
<p><b>«Tengo que dejar la mente en blanco».</b> No. Los pensamientos pasan y no hace falta pararlos. Se trata de no seguirlos cada vez que pasan, y de notar que están pasando.</p>
<p><b>«Si no me relajo, lo estoy haciendo mal».</b> Tampoco. Relajarse puede ser un efecto, pero convertirlo en objetivo suele tensar más. Si hoy estás nervioso, notar el nerviosismo con curiosidad ya es la práctica.</p>
<p><b>«Si me duermo, he fallado».</b> De noche, al revés: dormirte es el resultado deseado. Lo que sí conviene es no usar esta práctica como una obligación más que cumplir; si te genera ansiedad por rendir, bájale la exigencia o déjala por esa noche.</p>
<h2>Cómo saber si te sirve</h2>
<p>No hace falta creerlo: se puede comprobar. Elige cuatro o cinco noches seguidas, haz la práctica a una hora parecida y, por la mañana, apunta en una línea cuánto tardaste en dormirte (más o menos), cuántas veces te despertaste y cómo te sientes del 1 al 5. Compáralo con unas noches sin hacerla. Con tan pocos datos no puedes sacar conclusiones fuertes, pero sí hacerte una idea honesta de tu caso, que es más de lo que ofrecen casi todos los vídeos sobre el tema.</p>
<h2>Esta noche</h2>
<p>Después de leer, te propongo una práctica corta para la cama, de unos diez minutos, que no exige nada: tumbado, recorrer el cuerpo con la atención y soltar despacio al exhalar. No hay que «hacerla bien». Si te duermes antes del final, está perfecto, es justo lo que se busca.</p>`;

const U1_NOCHE_MAS=`
<h3>Por qué la exhalación</h3>
<p>Mucha gente nota que, al soltar el aire despacio, el cuerpo parece bajar una marcha. Una explicación habitual en la literatura es que una exhalación algo más larga se asocia con mayor actividad del sistema parasimpático (el que acompaña al descanso). ${tag("inv")} Es una asociación observada en estudios pequeños, no una palanca que garantice calma. Lo prudente es verlo como una ayuda para aterrizar, no como un interruptor.</p>
<h3>El cuerpo como fuente de información</h3>
<p>El neurólogo Damasio sostiene que sentimientos y decisiones se apoyan mucho en las señales del cuerpo: un nudo en el estómago, el corazón acelerado, la respiración contenida. ${tag("inv")} Eso respalda la idea de que aprender a leer esas señales tiene valor. Ojo con lo que <b>no</b> dice el libro: no habla de meditación ni de qigong, y que algo te suene «cuerpo» no lo vuelve terapéutico. Esa conexión es una extrapolación mía. ${tag("mine")} Y una advertencia suya que conviene recordar: sentirte tranquilo no demuestra que estés bien; hay personas que no notan su propio problema.</p>
<h3>Lo que dice la tradición</h3>
<p>${tag("trad")} En los textos taoístas que hemos leído, como el Secreto de la Flor de Oro, la respiración debe volverse <b>fina, silenciosa, sin ruido ni violencia</b>, y la atención se mantiene sin forzar. Es una descripción, desde dentro de la tradición, de lo mismo que proponemos: dejar que la respiración se afine sola, sin apretar. Krishnamurti iría más lejos: para él cualquier método ya es una trampa y solo vale <b>observar sin que haya alguien que observe y corrija</b>. Son posturas distintas, y verlas juntas ayuda a no quedarse con una sola.</p>
<h3>Qué puede salir mal</h3>
<p>La meditación y la atención al cuerpo también tienen efectos adversos. Una revisión de 2020 recogió efectos adversos en torno al 8 % de los participantes, con resultados muy dispares entre estudios; un estudio con 96 personas tras un programa de ocho semanas describió también casos de ansiedad, desrealización o recuerdos difíciles. ${tag("inv")} No es motivo para evitar la práctica, sí para hacerla gradual: pocos minutos, parar si algo se desborda, y no practicar en solitario cosas intensas si hay historia de trauma, depresión importante o ideas de hacerte daño. En ese caso, mejor con un profesional.</p>
<h3>Higiene del sueño, lo básico</h3>
<p>Los consejos habituales: acostarte y levantarte a horas parecidas, un cuarto oscuro y fresco, bajar luces y pantallas un rato antes de dormir, y no usar la cama para trabajar. Son recomendaciones corrientes de higiene del sueño; la ventaja de la atención al cuerpo es que se suma a ellas, no las sustituye. ${tag("trad")}</p>
<h3>El bucle del hábito y la curiosidad</h3>
<p>El psiquiatra Judson Brewer explica en una charla (que leímos entera) que muchos hábitos, de fumar a mirar el móvil, funcionan como un bucle: aparece un disparador, se hace la conducta y llega una pequeña recompensa que la refuerza. Su propuesta es parar un momento a mirar <b>qué se siente de verdad</b> durante el impulso, con curiosidad, hasta que el cuerpo «aprende» que esa recompensa no era tan buena. ${tag("trad")} Los datos que cita provienen sobre todo de su propio grupo y de estudios pequeños, así que es una idea sugerente y no un método garantizado. Para este curso sirve como forma de hablar de la atención: no es contener ni pelear con el impulso, es mirarlo.</p>
<p>Traducido a la cama: la rumiación (dar vueltas a lo mismo) también es un bucle. El disparador es el silencio, la conducta es pensar, y la recompensa es esa sensación de estar «resolviendo». Notar «estoy rumiando» y volver al apoyo del cuerpo no siempre la corta, pero cambia tu relación con ella.</p>
<h3>Lo que la medicina tradicional china dice del insomnio</h3>
<p>${tag("trad")} Dentro del marco de la medicina china, el corazón se asocia con el fuego, la alegría y la inquietud; cuando hay mucha agitación interior se dice que el «fuego del corazón» sube y no deja descansar. Es un mapa simbólico útil para observarte («esta noche estoy muy arriba»), no una explicación fisiológica demostrada, ni una razón para tomar nada. Si tienes insomnio, la medicina que cuenta es la que se ha estudiado con ensayos; este curso no recomienda hierbas ni pastillas para dormir.</p>
<h3>Si te despiertas de madrugada</h3>
<p>Un consejo muy extendido en la terapia cognitivo-conductual del insomnio es no quedarse en la cama dando vueltas durante mucho rato: si llevas un buen rato despierto y empiezas a angustiarte, levántate, haz algo tranquilo con luz tenue y vuelve cuando tengas sueño. ${tag("trad")} Es una recomendación habitual que no he contrastado aquí con una fuente concreta; si el problema es frecuente, un profesional puede darte una pauta ajustada a ti. Evita mirar el reloj: casi siempre empeora la ansiedad.</p>
<h3>Cuándo esta práctica no es para ti (por ahora)</h3>
<p>Si al cerrar los ojos y atender al cuerpo te vienen recuerdos dolorosos, una sensación de irrealidad o ansiedad que sube, abre los ojos, mira la habitación, apoya los pies en el suelo y nombra tres cosas que ves. Si pasa más de una vez, deja las prácticas internas y consulta con un profesional antes de seguir. Lo mismo si estás atravesando una depresión fuerte, un duelo reciente o tienes ideas de hacerte daño: en ese caso la prioridad es hablar con alguien, no meditar. En España, la línea 024 atiende la conducta suicida y es gratuita; ante dolor en el pecho, falta de aire o desmayo, el 112.</p>
<h3>Para seguir leyendo dentro del curso</h3>
<p>Si te quedas con ganas: la página <a href="#/respirar">Respiración básica</a> reúne cuatro formas suaves con su evidencia; <a href="#/profundizar/neurociencia">Neurociencia de la meditación</a> trata de hábito, rumiación y yo (con las advertencias de cada autor); y <a href="#/profundizar/estudios">Lo que dicen los estudios</a> recoge los artículos leídos, con sus límites y sus riesgos. Todo con la certeza etiquetada.</p>
<h3>Cómo leer un estudio sobre meditación sin dejarte llevar</h3>
<p>Los dos trabajos de sueño que he citado sirven de ejemplo para aprender a mirar un estudio. En el primero, 49 personas, mayores y con problemas de sueño: un grupo pequeño y de un único lugar, así que lo que se ve se aplica con cuidado a otros casos. La comparación fue con un programa de higiene del sueño (no con «nada»), lo cual es buena señal, y aun así el propio estudio midió el efecto justo al terminar y lo describe como a corto plazo.</p>
<p>En la revisión de 18 ensayos hay más matices. Cuando la atención plena se comparó con tratamientos del insomnio que ya funcionan, no se vio ventaja; cuando se comparó con actividades que solo ocupan el mismo tiempo, sí hubo mejora moderada. Los autores señalan debilidades que conviene conocer: casi nadie comprobó si los participantes creían que el tratamiento iba a funcionar (el efecto de la expectativa), muchos no ocultaron bien a quién tocaba qué grupo, y solo dos ensayos usaron una medida objetiva del sueño, el resto se basa en cuestionarios que rellena la persona. ${tag("inv")}</p>
<p>Aplicado a cualquier vídeo o libro, cuatro preguntas sencillas: ¿cuántas personas?, ¿con quién se comparó?, ¿se midió algo objetivo o solo cómo se sentían?, ¿quién gana si lo crees? Kahneman y Brewer, cada uno a su manera, insisten en lo mismo: lo vívido y lo seguro de sí mismo convencen más de lo que deberían. ${tag("inv")}</p>
<h3>Vocabulario para lo que vas a encontrar</h3>
<p><b>Atención plena (mindfulness):</b> notar con apertura lo que pasa ahora, sin juzgarlo. <b>Ancla:</b> algo estable a lo que vuelves, como la respiración o el apoyo del cuerpo. <b>Rumiación:</b> darle vueltas una y otra vez a lo mismo. <b>Interocepción:</b> percibir lo que ocurre dentro del cuerpo (latido, hambre, tensión). <b>Sistema parasimpático:</b> la parte del sistema nervioso asociada con el reposo y la digestión. <b>Dantian:</b> en la tradición, zona del abdomen bajo donde «se asienta» la atención; es un marco tradicional, no una estructura anatómica. ${tag("trad")}</p>
<h3>Una mirada comparada: qué hacen otras tradiciones con la quietud</h3>
<p>El zhan zhuang (estar de pie como un poste) de la tradición china busca justo lo que haces por la mañana: sentir el peso, soltar tensión y dejar la mente en el cuerpo. Los textos de alquimia interior hablan de una «luz» que se hace girar con la atención, y de una respiración tan fina que casi no se oye; son metáforas de un estado de calma, no instrucciones para forzar nada. ${tag("trad")} En la tradición védica de indagación (Ramana Maharshi) la quietud se usa para preguntar «¿quién nota esto?», una práctica que más adelante veremos con sus cautelas. Y en la filosofía antigua que estudió Pierre Hadot, los ejercicios espirituales (repasar el día, imaginar lo peor para valorar lo que tienes) son una forma occidental de lo mismo: entrenar la atención. Verlo junto da perspectiva: no hay una única manera de parar y notar, y ninguna es un secreto reservado.</p>
<h3>Una advertencia sobre las promesas</h3>
<p>Mucho contenido sobre meditación para dormir promete «reprogramar el subconsciente», sanar el pasado o atraer cosas. ${tag("no")} No hay pruebas de eso. Lo que sí se puede decir es mucho más modesto y suficiente: atender al cuerpo y alargar la exhalación puede ayudarte a aterrizar, y practicar con regularidad puede mejorar algo tu sueño. Si un audio te promete más que eso, desconfía de lo que añade.</p>
<h3>Una idea para la semana</h3>
<p>Elige un momento fijo (al acostarte, por ejemplo) y hazlo cuatro o cinco noches seguidas. Al día siguiente, anota en una línea cómo te despertaste. Es tu pequeño experimento de uno: el diario del curso sirve para eso. No esperes cambios espectaculares; busca cambios pequeños y comprobables.</p>`;

const U1_MEDIT=[
 ["Preparar (1 min)","Tumbado boca arriba, con el cuerpo cómodo. Baja luces y pantallas. Si te molesta algo, ajusta la postura ahora, no a mitad. Deja las manos donde estén a gusto."],
 ["Llegar (1 min)","Nota dónde se apoya el cuerpo: la cabeza, los hombros, la espalda, las piernas. Sin cambiar nada. Si aparece un pensamiento, es bienvenido; vuelve al apoyo del cuerpo cuando puedas."],
 ["La respiración tal como es (2 min)","Nota dónde sientes la respiración. No la cambies. Mira si es corta o larga, y qué parte del cuerpo se mueve."],
 ["Exhalar un poco más largo (2 min)","Si te apetece, deja que la exhalación sea algo más larga que la inhalación, sin esfuerzo y sin retener el aire. Si te mareas o notas ansia de aire, vuelve a tu ritmo."],
 ["Recorrer el cuerpo (3 min)","Con cada exhalación, lleva la atención a una zona y suéltala: frente, mandíbula, hombros, brazos, manos, abdomen, caderas, piernas, pies. No hace falta que se relaje: basta con mirar y dejarla caer."],
 ["Dormirte (el tiempo que haga falta)","Deja de seguir las instrucciones. Si estás despierto, quédate con el apoyo del cuerpo y el aire que entra y sale. Si te dormiste, la práctica terminó."]
];

/* ---------- Unidad 1: mañana ---------- */
const U1_MANANA=`
<p>Por la mañana el cuerpo está más frío y la cabeza ya está arrancando. Es buen momento para lo contrario de la noche: <b>despertar el cuerpo con suavidad</b> y dejar la atención puesta en lo físico antes de que el día te arrastre.</p>
<h2>Dos ideas que sostienen la práctica</h2>
<p><b>1. Sensación antes que forma.</b> En el qigong no se busca la postura perfecta, sino sentir qué pasa dentro de ella. Por eso practicamos al 70 %: lo bastante para notar, lo bastante poco para no apretar. Si hay dolor, no es el 70 %.</p>
<p><b>2. Peso en el suelo.</b> Antes de mover nada, siente el peso en los pies. Rodillas ligeramente flojas (nunca bloqueadas), hombros caídos, mirada suave. La tradición lo llama arraigarse; lo comprobable es que mejora el equilibrio y la conciencia del cuerpo. ${tag("trad")}</p>
<h2>La postura base, pieza a pieza</h2>
<p>Esta es la forma que usaremos al principio de casi todo. Léela despacio y prueba cada punto, sin prisa:</p>
<p><b>Pies:</b> a la anchura de los hombros, paralelos, con el peso repartido entre talón, base del dedo gordo y base del meñique, no solo en los talones. <b>Rodillas:</b> ligeramente flexionadas, como si fueran a sentarse una pizca; si las bloqueas, la tensión sube a la espalda. <b>Pelvis:</b> ni echada hacia atrás ni hacia delante; imagina que la cola cae hacia el suelo. En la tradición se llama a ese plegado desde la ingle <i>kua</i>. <b>Columna:</b> larga, como si un hilo tirara suavemente de la coronilla, sin sacar el pecho. <b>Hombros y brazos:</b> sueltos, los brazos ligeramente separados del cuerpo, como si sostuvieran un globo pequeño. <b>Cabeza y ojos:</b> mentón ligeramente recogido, mirada suave al frente, sin enfocar. <b>Lengua y mandíbula:</b> la lengua relajada, los dientes sin apretar. <b>Respiración:</b> natural, por la nariz.</p>
<p>Si estas indicaciones te abruman, quédate con tres: <b>peso en los pies, rodillas sueltas, hombros caídos</b>. El resto llegará con las semanas. ${tag("trad")}</p>
<h2>Errores frecuentes</h2>
<p><b>Apretar para «hacerlo bien».</b> Si notas la mandíbula, el cuello o las manos en tensión, suéltalos primero. <b>Bloquear las rodillas.</b> Doblarlas un poco protege las articulaciones. <b>Contener la respiración sin darte cuenta.</b> Es común al concentrarte; si lo notas, suelta el aire y sigue. <b>Hacerlo con prisa para llegar al final.</b> No hay final: la unidad termina cuando termina el tiempo que elegiste. <b>Compararte.</b> Tu cuerpo de hoy es el único punto de partida.</p>
<h2>Qué dice la investigación sobre este tipo de ejercicio</h2>
<p>Cuando hablamos de qigong y tai chi en general (no solo de esta postura), la fuente oficial estadounidense de medicina complementaria los considera, en conjunto, prácticas seguras; el apoyo más sólido es para el equilibrio y la prevención de caídas en personas mayores y para dolor de rodilla por artrosis (con tai chi), mientras que para otros problemas la evidencia es limitada o mixta. ${tag("inv")} Las revisiones del Baduanjin concluyen mejoras posibles en equilibrio, fuerza y capacidad cardiorrespiratoria, con calidad mejorable (ver la página de Evidencia). Nadie promete aquí curar nada: se trata de moverte con atención.</p>
<h2>Durante el día</h2>
<p>La práctica de la mañana no tiene por qué quedarse en la mañana. Algunas micro-prácticas de un minuto: notar los pies al esperar el ascensor, soltar los hombros antes de abrir el correo, dar tres exhalaciones largas antes de una llamada, o salir a la calle y mirar lejos unos segundos. No cuentan como «sesión», pero entrenan lo mismo: darte cuenta.</p>
<p>Si caminas descalzo en casa, un suelo seguro basta para que la planta del pie reciba más información. ${tag("trad")} Lo que se dice de «cargarse de energía de la tierra» no está demostrado ${tag("no")}; sí es razonable que mejore la sensibilidad del pie y el equilibrio. Cuidado con el frío, los cristales y cualquier problema de sensibilidad (diabetes).</p>
<h2>Elige tu duración</h2>
<p>Hoy no hace falta más que esto. Elige 5, 10 o 15 minutos según el tiempo que tengas; lo importante es la regularidad, no la duración. Los pasos están justo debajo. En todos los casos: <b>sin retener el aire, sin forzar</b>, y parar si hay dolor agudo, mareo u opresión en el pecho.</p>
<p>Si algún día no te apetece, hazlo en versión mínima: tres respiraciones de pie sintiendo el suelo. Eso ya cuenta.</p>`;
const U1_PRACT={
 5:[["De pie, sintiendo el suelo","1 min","Pies a la anchura de los hombros, rodillas flojas. Nota el peso en la planta de los pies."],["Sacudida suave","1 min","Mueve suavemente los hombros, los brazos y las rodillas, como quien se sacude el sueño. Sin prisa."],["Respiración natural","2 min","Nota el aire entrar y salir por la nariz. Si quieres, exhala un poco más largo, sin retener."],["Cerrar","1 min","Manos sobre el abdomen. Pregúntate cómo estás ahora, con curiosidad."]],
 10:[["De pie, sintiendo el suelo","2 min","Pies a la anchura de los hombros, rodillas flojas. Nota el peso en la planta de los pies y cómo se reparte."],["Sacudida suave","2 min","Hombros, brazos, rodillas y columna, con movimientos pequeños. Que el cuerpo se afloje solo."],["Giros suaves","2 min","Gira el tronco a un lado y a otro, dejando que los brazos acompañen, sin forzar el rango."],["Respiración natural","3 min","Atención al aire. Exhalación algo más larga si te apetece, sin retener."],["Cerrar","1 min","Manos sobre el abdomen y una pregunta: ¿cómo estoy ahora?"]],
 15:[["De pie, sintiendo el suelo","2 min","Pies a la anchura de los hombros, rodillas flojas, peso repartido."],["Sacudida suave","2 min","Hombros, brazos, rodillas y columna."],["Giros y estiramientos","3 min","Giros de tronco, inclinación lateral suave y estiramiento de brazos hacia arriba, solo hasta donde no tires."],["Primera pieza del Baduanjin, tres repeticiones lentas","3 min","«Sostener el cielo con las manos»: tienes los pasos y errores frecuentes en la página de la pieza 1. Respiración natural, sin retener."],["Quieto, de pie","3 min","Manos sobre el abdomen. Atención al peso y a la respiración tal como es."],["Cerrar","2 min","Anota en una línea cómo te sientes: ese es tu diario."]]
};

/* ---------- páginas ---------- */
const stageHtml=e=>{const here=aqui();const cur=here&&here.e.n===e.n;
 return `<li class="etapa${cur?" here":""}"><div class="num">${e.n}</div><div class="cuerpo"><b>${esc(e.t)}</b>${cur?' <span class="aqui">Estás aquí</span>':""}<br><span class="mut">${esc(e.d)}</span>
 <ul class="unid">${e.u.map(u=>u.ok?`<li><a href="#/u/1">${esc(u.t)}</a> ${unitDone(u.id)?"✓ hecha":"(noche y mañana)"}</li>`:`<li class="pend">${esc(u.t)} <small>por escribir</small></li>`).join("")}</ul></div></li>`};

P.empieza=()=>{
 const here=aqui();
 return `<div class="crumb">Itinerario</div><h1>Empieza aquí</h1>
 <p class="lead">Un recorrido en orden, de lo más sencillo a lo más profundo, con dos momentos al día: <b>por la noche</b> lees y te preparas para dormir; <b>por la mañana</b> lees un poco y practicas.</p>
 ${callout("Qué vas a hacer","Cada unidad tiene dos partes. <b>Noche:</b> una lectura de unos 5 minutos, un desplegable para profundizar en el porqué (entre 5 y 10 minutos más) y una meditación breve, pensada para dormir. <b>Mañana:</b> una lectura de unos 5 minutos y una práctica de 5, 10 o 15 minutos (respiración, posturas, estiramientos, movimientos).","gold")}
 ${callout("Por qué y para qué","Para que lo que haces tenga fundamento y tú sepas por qué lo haces. El curso no quiere formarte como profesor: quiere que <b>conozcas estas prácticas desde dentro</b>, que sepas qué hay detrás (investigación, tradición o simple creencia) y que las apliques en ti con prudencia. Cada afirmación lleva su etiqueta de certeza.","")}
 ${callout("De dónde partes y adónde vas","<b>Origen:</b> no necesitas experiencia previa ni flexibilidad. Basta con poder estar de pie o tumbado unos minutos. <b>Destino:</b> una práctica diaria propia (Baduanjin y atención), una idea clara de qué es el qi y qué no, y criterio para valorar vídeos, maestros y promesas.","")}
 <h2>Tu itinerario${here?` · estás en la etapa ${here.e.n}`:""}</h2>
 <ol class="itin">${ETAPAS.map(stageHtml).join("")}</ol>
 <p class="mut">Las unidades «por escribir» están previstas; hoy solo está la <b>Unidad 1</b>, como muestra para revisar el formato antes de escribir las demás. No hay calendario: avanzas cuando terminas cada unidad, no cuando pasan los días.</p>
 <p><a class="btn primary" href="#/u/1" style="padding:12px 24px">Empezar la Unidad 1 · Parar y notar</a></p>
 <h2>Qué más hay en el curso</h2>
 <p>Todo lo demás (mapa del cuerpo, Meditar y profundizar, evidencia, fuentes) está en el menú lateral, bajo «Biblioteca». Úsalo como consulta cuando una unidad te lleve allí.</p>`;
};

P.u=(arg)=>{
 if(String(arg)!=="1")return `<div class="crumb">Itinerario</div><h1>Unidad por escribir</h1><p>Esta unidad todavía no está escrita. Vuelve al <a href="#/empieza">itinerario</a>.</p>`;
 const m1=mins(U1_NOCHE),m2=mins(U1_NOCHE_MAS),m3=mins(U1_MANANA);
 const sel=+(Q.S.itDur||10);
 const nd=done("u1","noche"),md=done("u1","manana");
 return `<div class="crumb">Etapa 1 · Parar y notar</div><h1>Unidad 1 · Parar y notar</h1>
 <p class="lead">Dos momentos: por la noche (leer, profundizar y meditar para dormir) y por la mañana (leer y practicar).</p>
 <p><a href="#/empieza">← Itinerario</a></p>
 <h2>🌙 Noche · leer (≈${m1} min)</h2>
 <div class="card lectura">${U1_NOCHE}</div>
 <details><summary><b>Profundizar en el porqué</b> (≈${m2} min más)</summary><div class="lectura">${U1_NOCHE_MAS}</div></details>
 <h2>🌙 Noche · meditación para dormir (≈10 min)</h2>
 <div class="card"><p>Texto para leer antes o para recordar. No hace falta seguirlo al pie de la letra. <b>No es un tratamiento del insomnio</b>; si el problema persiste, consulta a un profesional.</p>
 <ol>${U1_MEDIT.map(s=>`<li><b>${esc(s[0])}.</b> ${esc(s[1])}</li>`).join("")}</ol>
 <p class="mut">Música opcional (el silencio también vale): <a href="https://open.spotify.com/playlist/1PZxIdnTH5RTHjvqQrsYpF" target="_blank" rel="noopener">lista «Medit_Deep_Theta»</a> para meditar o dormir, y <a href="https://open.spotify.com/playlist/7j6oxGGCjb8eMj2q587gAX" target="_blank" rel="noopener">lista «¥»</a>. Son listas personales del autor del curso; se abren en Spotify. Que una música «induzca ondas theta» no está demostrado ${tag("no")}: elige la que te relaje, a volumen bajo.</p></div>
 <p><label><input type="checkbox" data-itchk="noche"${nd?" checked":""}> He hecho la parte de la noche</label></p>
 <h2>☀️ Mañana · leer (≈${m3} min)</h2>
 <div class="card lectura">${U1_MANANA}</div>
 <h2>☀️ Mañana · práctica</h2>
 <p>Elige duración: ${[5,10,15].map(d=>`<button class="btn${sel===d?" primary":""}" data-itdur="${d}">${d} min</button>`).join(" ")}</p>
 <div class="card"><ol>${U1_PRACT[sel].map(s=>`<li><b>${esc(s[0])}</b> · ${esc(s[1])}<br><span class="mut">${esc(s[2])}</span></li>`).join("")}</ol></div>
 ${callout("Seguridad","Sin retener el aire, sin forzar, al 70 %. Si hay dolor agudo, mareo, opresión en el pecho o una molestia que persiste, para y consulta a un profesional. No puedo ver tu postura: grábate o acude a un profesor presencial.","warn")}
 ${Q.guiaGrupo("Respiración y postura","Para ver cómo se hace: la postura de pie y la respiración abdominal. Ninguno enseña retenciones.")}
 <p>También tienes un <a href="#/sesion">cronómetro guiado</a> si prefieres que te marque el tiempo.</p>
 <p><label><input type="checkbox" data-itchk="manana"${md?" checked":""}> He hecho la parte de la mañana</label></p>
 ${nd&&md?callout("Unidad 1 completa","Bien. La Unidad 2 («Estar de pie») está por escribir; cuando J dé el visto bueno a este formato, seguirá el itinerario.","gold"):""}
 <h2>Fuentes de esta unidad</h2>
 <ul class="mut"><li>Black y cols., JAMA Internal Medicine, 2015 (49 adultos mayores, atención plena frente a higiene del sueño): <a href="https://pubmed.ncbi.nlm.nih.gov/25686304/" target="_blank" rel="noopener">PubMed</a>.</li>
 <li>Rusch y cols., Annals of the New York Academy of Sciences, 2019 (revisión de 18 ensayos, 1.654 personas): <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6557693" target="_blank" rel="noopener">PMC</a>.</li>
 <li>Respiración lenta y variabilidad cardiaca: Zaccaro y cols., 2018, y otras revisiones en <a href="#/recursos">Recursos contrastados</a>.</li>
 <li>Efectos adversos de la meditación: Britton y cols., 2021, y la revisión de 2020, en <a href="#/profundizar/estudios">Lo que dicen los estudios</a>.</li>
 <li>Damasio, El error de Descartes, y Secreto de la Flor de Oro: ver <a href="#/profundizar">Meditar y profundizar</a>. Lectura parcial; ver la bitácora.</li></ul>`;
};

/* ---------- navegación: itinerario primero, biblioteca plegada ---------- */
const itinNav=ETAPAS.map(e=>["#/"+(e.u[0].ok?"u/1":"empieza"),e.n+" · "+e.t]);
Q.NAV.splice(0,Q.NAV.length,
 ["Tu itinerario",[["#/empieza","▶ Empieza aquí"]].concat(itinNav)],
 ["Práctica",[["#/sesion","Sesión de hoy (cronómetro)"],["#/baduanjin","Baduanjin · 8 piezas"],["#/yijinjing","Yijinjing · 12 formas"],["#/respirar","Respiración básica"],["#/diario","Diario y experimento"]]],
 ["Biblioteca · entender",[["#/lecciones","Diez mini-lecciones"],["#/fundamentos","Qi, dantian y meridianos"],["#/mapa","Mapa del cuerpo"],["#/cuerpo","Cuerpo y fascias"],["#/canales","Canales y órganos"],["#/sentir","El cuerpo que siente"],["#/profundizar","Meditar y profundizar"],["#/suenos","Sueños"],["#/breathwork","Respiración, Wim Hof y frío"],["#/alimentacion","Alimentación y plantas"]]],
 ["Biblioteca · contrastar",[["#/evidencia","Evidencia"],["#/recursos","Recursos contrastados"],["#/videos","Vídeos y fotos"],["#/fuentes","Fuentes"],["#/glosario","Glosario"],["#/investigar","Por investigar"],["#/seguridad","Seguridad"]]],
 ["Autoevaluación",[["#/quiz","Quiz por temas"],["#/mitos","¿Mito o realidad?"],["#/logros","Logros y XP"],["#/ruta","Ruta 0→80"],["#/plan","Plan de 16 semanas"]]],
 ["Más",[["#/instalar","Instalar y copia"],["https://350jzz-code.github.io/raices-del-aliento/","Raíces del Aliento ↗"]]]
);

/* ---------- eventos de la unidad ---------- */
document.addEventListener("change",e=>{const c=e.target&&e.target.dataset&&e.target.dataset.itchk;if(!c)return;const p=prog();p.u1=p.u1||{};p.u1[c]=e.target.checked;Q.save();Q.route()});
document.addEventListener("click",e=>{const d=e.target&&e.target.dataset&&e.target.dataset.itdur;if(!d)return;Q.S.itDur=+d;Q.save();Q.route()});

/* ---------- estilos ---------- */
const st=document.createElement("style");st.textContent=`
.itin{list-style:none;padding:0;margin:14px 0}
.itin .etapa{display:flex;gap:14px;align-items:flex-start;padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);margin:10px 0}
.itin .etapa.here{border-color:var(--jade);box-shadow:var(--shadow)}
.itin .num{flex:0 0 38px;height:38px;border-radius:50%;background:var(--grad);color:#04120d;display:grid;place-items:center;font:700 1.1rem var(--serif)}
.itin .aqui{background:var(--jade);color:#04120d;border-radius:99px;padding:2px 10px;font-size:.72rem;font-weight:700}
.itin .unid{margin:.4em 0 0;padding-left:1.1em}.itin .pend{color:var(--tx3)}
.lectura{max-width:68ch;line-height:1.7}.lectura h2{font-size:1.1rem;margin-top:1.4em}.lectura h3{font-size:1rem;margin-top:1.2em}
`;document.head.appendChild(st);
if(!Q.hooks)Q.hooks=[];
})();
