// Contenido del libro-aventura. Textos propios y breves; el detalle y las fuentes están en el curso.
const BASE="https://350jzz-code.github.io/curso-qigong/#/";
window.BASE=BASE;
window.NIVELES=[{min:0,n:"Semilla"},{min:10,n:"Raíz"},{min:25,n:"Tronco"},{min:40,n:"Ramas"},{min:55,n:"Flor"},{min:70,n:"Fruto"}];
window.CAPS=[
{id:"c1",nivel:"Semilla",titulo:"I · La semilla escucha",
 intro:"Llegas a un claro. En el suelo hay una semilla y nadie te dice cómo crecerá. Antes de hacer nada, aprendes lo único que sirve siempre: parar y notar. El cuerpo habla en sensaciones, y el primer territorio del viaje es aprender a oírlo sin juzgar.",
 mision:"Durante cuatro semanas, anota cada día una sola línea: qué noto en el cuerpo y cómo respiro.",
 raices:[
 {id:"r1a",t:"La raíz del aliento",d:"Respirar sin forzar",xp:3,tag:"inv",txt:"Empieza por lo más sencillo: respirar por la nariz, hacia el abdomen, sin retener el aire y sin forzar. Las revisiones de respiración lenta muestran mejoras modestas de calma y variabilidad cardiaca; no hacen falta técnicas raras para ello.",link:["respirar","Respiración básica"]},
 {id:"r1b",t:"La raíz de estar de pie",d:"Cinco minutos quieto",xp:3,tag:"trad",txt:"Ponte de pie con las rodillas flojas, los hombros sueltos y la mirada suave durante cinco minutos. La tradición lo llama zhan zhuang o postura de vacío; aquí es un modo de sentir el peso, la tensión y el suelo.",link:["","El curso: primeras formas"]},
 {id:"r1c",t:"La raíz del criterio",d:"Distinguir lo que se sabe",xp:3,tag:"inv",txt:"Antes de seguir, una regla de oro: cada afirmación es o bien respaldada por investigación, o bien enseñanza de la tradición, o bien no demostrada. Todo el libro lo marca con etiquetas.",link:["recursos","Recursos contrastados"]}]},
{id:"c2",nivel:"Raíz",titulo:"II · Echar raíces",
 intro:"La semilla se abre y baja. El árbol primero crece hacia dentro de la tierra: pies, cadera, equilibrio. Aquí el qigong deja de ser idea y se hace movimiento: despacio, al 70 %, sin dolor.",
 mision:"Haz el primer Baduanjin completo 3 o 4 días por semana durante dos semanas.",
 raices:[
 {id:"r2a",t:"La raíz del brocado",d:"Baduanjin, las ocho piezas",xp:4,tag:"inv",txt:"Baduanjin es una serie suave de ocho ejercicios. Una revisión de 19 ensayos encontró mejoras en equilibrio y dolor en algunas poblaciones, con calidad mejorable. Se aprende con paciencia, y mejor con un profesor o grabándote.",link:["","Baduanjin en el curso"]},
 {id:"r2b",t:"La raíz de los pies",d:"Descalzo y tierra",xp:3,tag:"trad",txt:"Caminar descalzo en suelo seguro despierta la planta del pie. La tradición lo vincula a arraigarse; lo que sí se puede decir es que entrena el equilibrio y la sensibilidad del pie. Cuidado con el frío y los cristales.",link:["canales","Canales y órganos"]},
 {id:"r2c",t:"La raíz de la pelvis",d:"Suelo pélvico y kua",xp:3,tag:"trad",txt:"Pliega desde la ingle (kua) y siente el suelo pélvico suelto, no apretado. Relajar esa zona es una idea que repiten varios maestros; lo prudente es contrastarlo con fisioterapia de suelo pélvico.",link:["sentir","El cuerpo que siente"]}]},
{id:"c3",nivel:"Tronco",titulo:"III · El tronco y los ríos",
 intro:"El tronco sube. Por dentro, la tradición dibuja ríos: canales, órganos, emociones y estaciones. No es anatomía, es un mapa que ordena la experiencia; úsalo como mapa y no como diagnóstico.",
 mision:"Escoge una infusión de la tabla verificada y pruébala una semana solo si no te afecta ninguna precaución.",
 raices:[
 {id:"r3a",t:"El río de los canales",d:"Meridianos y órganos",xp:4,tag:"trad",txt:"La medicina china asocia cada órgano con una emoción, una estación y un canal: hígado e ira, corazón y alegría o inquietud, bazo y preocupación, pulmón y tristeza, riñón y miedo. Es un marco tradicional útil para observarte; no está demostrado como causa de enfermedad.",link:["canales","Canales y órganos"]},
 {id:"r3b",t:"El río de las plantas",d:"Infusiones con aviso",xp:4,tag:"trad",txt:"Hay plantas con monografía europea de uso tradicional (hinojo, tila, diente de león, espino albar, cola de caballo) y otras con estudios (hibisco). Todas con precauciones e interacciones; nunca sustituyen un tratamiento.",link:["alimentacion","Alimentación y plantas"],aviso:true},
 {id:"r3c",t:"El río del agua",d:"Sal, potasio, proteína",xp:3,tag:"inv",txt:"El cuerpo necesita electrolitos y proteína en cantidades razonables, y los excesos o defectos importan sobre todo con enfermedad renal o medicación. Las cifras de organismos oficiales están en el curso.",link:["alimentacion","Alimentación y plantas"]}]},
{id:"c4",nivel:"Ramas",titulo:"IV · Las ramas se abren",
 intro:"Las ramas buscan la luz: es el territorio de la mente. Aquí se mezclan la meditación, la respiración, el frío, los sueños y la música. Es también donde más afirmaciones sin respaldo circulan, así que llevas la linterna del criterio.",
 mision:"Haz una meditación de atención de 10 minutos tres veces esta semana y anota qué notaste.",
 raices:[
 {id:"r4a",t:"La rama de la atención",d:"Grinberg: observar todo",xp:4,tag:"trad",txt:"La técnica de Grinberg, explicada por él mismo, consiste en observar sin juzgar la respiración, luego el cuerpo, los pensamientos, las emociones y los sonidos. Es suave y sin retenciones; sus promesas de sanación o de percepción extraordinaria no están demostradas.",link:["profundizar","Meditar y profundizar"]},
 {id:"r4b",t:"La rama del frío",d:"Wim Hof con avisos",xp:3,tag:"inv",txt:"La exposición gradual al frío tiene algún respaldo en ensayos pequeños (ducha fría y menos bajas por enfermedad en un estudio holandés, bienestar subjetivo). La respiración con retención de Wim Hof puede provocar desmayo: nunca en agua, de pie ni conduciendo, y con consulta previa si hay problemas de corazón, tensión o epilepsia.",link:["breathwork","Respiración, Wim Hof y frío"],aviso:true},
 {id:"r4c",t:"La rama de los sueños",d:"Diario y atención",xp:3,tag:"trad",txt:"Anotar los sueños al despertar entrena la atención y la memoria. Jung los trató como símbolos personales; la neurociencia aún discute su función. Úsalos como material de reflexión, no como predicciones.",link:["suenos","Sueños"]}]},
{id:"c5",nivel:"Flor",titulo:"V · La flor del criterio",
 intro:"La flor es lo que otros ven: criterio. Has visto tanto vídeo, tanta promesa y tanto maestro que toca aprender a decir «esto sí, esto quizá, esto no». Sin esa flor, el árbol da frutos raros.",
 mision:"Evalúa tú mismo tres vídeos o textos nuevos con las tres etiquetas y anota qué dejarías fuera.",
 raices:[
 {id:"r5a",t:"La flor de las fuentes",d:"Qué se leyó de verdad",xp:4,tag:"inv",txt:"En la bitácora del curso cada recurso dice cuánto se leyó realmente: transcripción completa, un tramo o solo la ficha. Es la regla para no engañarte con títulos sensacionalistas.",link:["bitacora","Bitácora de investigación"]},
 {id:"r5b",t:"La flor de los riesgos",d:"Meditación y respiración",xp:4,tag:"seg",txt:"La meditación intensa y la respiración forzada pueden tener efectos adversos; la investigadora Willoughby Britton lo documenta. Regla del curso: gradual, sin retenciones forzadas, y parar ante un malestar que persiste.",link:["recursos","Recursos contrastados"],aviso:true},
 {id:"r5c",t:"La flor del DMT endógeno",d:"Qué se midió y qué no",xp:3,tag:"no",txt:"En ratas se ha medido DMT en la corteza; en humanos no hay cuantificación en cerebro; que respirar rápido o retener el aire lo libere es una hipótesis sin demostrar. Nada aquí trata de tomar sustancias.",link:["recursos","Recursos contrastados"]}]},
{id:"c6",nivel:"Fruto",titulo:"VI · El fruto",
 intro:"El fruto no se persigue, se madura. Aquí se juntan las raíces: cuerpo que siente, respiración tranquila, atención y criterio. Jung, Grof, los toltecas y el taoísmo son ahora conversaciones, no dogmas.",
 mision:"Diseña tu experimento personal de ocho semanas: qué practicas, cuándo, y qué medirás.",
 raices:[
 {id:"r6a",t:"El fruto de la imaginación",d:"Jung y la imaginación activa",xp:4,tag:"trad",txt:"La imaginación activa de Jung es dialogar con las imágenes que aparecen, manteniendo la conciencia despierta. Se practica con calma y mejor con acompañamiento si aparece algo difícil.",link:["profundizar","Meditar y profundizar"]},
 {id:"r6b",t:"El fruto del umbral",d:"Grof: lo que no se hace en solitario",xp:3,tag:"seg",txt:"La respiración holotrópica se hace en grupo con facilitadores formados. Los propios Grof insisten en un contexto seguro y acompañantes entrenados. Aquí es solo conocimiento, no práctica en solitario.",link:["breathwork","Respiración, Wim Hof y frío"],aviso:true},
 {id:"r6c",t:"El fruto de la ruta",d:"Seis semanas para integrar",xp:4,tag:"mine",txt:"Una ruta de seis semanas que mezcla movimiento, respiración, meditación y diario para que lo aprendido se quede en el cuerpo.",link:["ruta_profunda","Ruta de 6 semanas"]}]}
];
window.TAGS={inv:["🟢 Investigación","t-inv"],trad:["🟡 Tradición","t-trad"],no:["🔴 No demostrado","t-no"],seg:["⛔ Con aviso de seguridad","t-seg"],mine:["🧩 Síntesis propia","t-trad"]};
// Asociaciones tradicionales para «cómo te sientes hoy» (marco de la tradición, NO diagnóstico)
window.ASOC=[
 {k:/(miedo|asust|inseguro|terror)/i,org:"Riñón y vejiga (agua, invierno)",chakra:"raíz o primer chakra",ej:"Postura de pie con rodillas flojas, cinco minutos; caminar descalzo en suelo seguro",beb:"Agua templada o una infusión suave que te siente bien (consulta la tabla de plantas)"},
 {k:/(ira|rabia|enfad|frustr|irritab|tension)/i,org:"Hígado y vesícula (madera, primavera)",chakra:"plexo solar o tercer chakra",ej:"Baduanjin: «disparar un arco» y estiramientos laterales suaves",beb:"Infusión de manzanilla o tila, si no hay precauciones en tu caso"},
 {k:/(trist|duelo|nostalg|llor|melancol)/i,org:"Pulmón e intestino grueso (metal, otoño)",chakra:"corazón o cuarto chakra",ej:"Respiración natural abdominal y paseo; abrir el pecho con suavidad",beb:"Infusión caliente de jengibre si lo toleras"},
 {k:/(preocup|rumia|agobi|dar vueltas|cansanc|pesad)/i,org:"Bazo y estómago (tierra, final del verano)",chakra:"plexo solar o tercer chakra",ej:"Baduanjin: «separar cielo y tierra» y caminar con atención",beb:"Hinojo o menta tras la comida, si no hay precauciones"},
 {k:/(ansied|nervios|inquiet|insomn|no duermo|palpit|acelerad)/i,org:"Corazón (fuego, verano)",chakra:"corazón o cuarto chakra",ej:"Respiración lenta sin retención; atención al cuerpo con los ojos cerrados",beb:"Tila o espino albar según tu situación; no sustituyen medicación"},
 {k:/(espalda|cuello|hombro|rodilla|dolor|molest)/i,org:"Canales musculares y fascia (tradición: estancamiento de qi)",chakra:"el chakra más cercano a la zona (marco tradicional)",ej:"Movimiento suave y pequeño, al 70 %; si hay dolor agudo, para",beb:"Agua y, si procede, consulta a un profesional"}
];
window.ALARM=/(dolor (fuerte )?(en el )?pecho|opresi[oó]n|falta de aire|no puedo respirar|desmay|hacerme da[nñ]o|suicid|quitarme la vida|no quiero vivir|acabar con todo)/i;
