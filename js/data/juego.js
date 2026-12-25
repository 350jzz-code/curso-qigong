// Quiz, mitos, mini-lecciones, rutinas y plan de 16 semanas. Texto propio (sin copiar de los libros).
window.QUIZ = [
 {tema:"Baduanjin", q:"¿Cuántas piezas tiene el Baduanjin?", o:["6","8","12","24"], a:1, e:"Ocho. El nombre significa «ocho piezas de brocado»."},
 {tema:"Baduanjin", q:"En «Mirar hacia atrás» (pieza 4), ¿qué debe girar?", o:["Todo el tronco","Solo la cabeza","Solo los ojos y los pies","Las rodillas"], a:1, e:"Solo la cabeza. Girar el tronco es el error típico, según el manual de la CHQA."},
 {tema:"Baduanjin", q:"¿Qué respiración se recomienda al empezar?", o:["Abdominal inversa","Retener el aire en las pausas","Respiración natural","Hiperventilar"], a:2, e:"Natural. El manual recomienda dominar primero los movimientos y solo después acompasar la respiración."},
 {tema:"Baduanjin", q:"¿Qué se recomienda en la pieza 8 respecto a la mandíbula, aunque el libro diga lo contrario?", o:["Apretar fuerte","Mantenerla suelta","Abrir la boca","Morderse la lengua"], a:1, e:"Suelta. Es un criterio de prudencia de este curso: no hace falta apretar los dientes.", t:"seg"},
 {tema:"Cuerpo", q:"¿Qué dice la regla del 70 %?", o:["Hacer el 70 % de las repeticiones","No pasar del 70 % del rango o esfuerzo máximo","Respirar el 70 % del tiempo por la nariz","Practicar 70 minutos"], a:1, e:"Nunca estirar ni sostener al máximo. Viene de Peter Wayne (Harvard) y es oro para Baduanjin y Yijinjing."},
 {tema:"Cuerpo", q:"¿Qué es el «kua»?", o:["Un punto del pie","El pliegue de la ingle, desde donde se pliega la cadera","Un sonido de respiración","Una postura de manos"], a:1, e:"Plegar desde la ingle protege la zona lumbar y las rodillas. Wayne y Mitchell coinciden."},
 {tema:"Cuerpo", q:"¿En cuánto tiempo suelen hablar los autores de cambios sólidos en tejido conectivo?", o:["3 días","2 semanas","De 6 a 24 meses","Nunca cambia"], a:2, e:"Es una pauta de los autores (no un resultado de ensayo): el colágeno se renueva despacio. Paciencia.", t:"inv"},
 {tema:"Cuerpo", q:"¿Qué dice el propio Myers sobre sus líneas miofasciales?", o:["Están demostradas clínicamente","Son meridianos de acupuntura","No son una ciencia establecida","Solo sirven para el yoga"], a:2, e:"Él mismo lo escribe. Úsalas como mapa de atención.", t:"no"},
 {tema:"Yijinjing", q:"¿Cuántas formas tiene el Yijinjing de la CHQA?", o:["8","12","18","24"], a:1, e:"Doce."},
 {tema:"Yijinjing", q:"La leyenda de que Bodhidharma creó el Yijinjing es…", o:["Un hecho histórico probado","Una leyenda sin comprobar","Una invención reciente","Un texto médico"], a:1, e:"Leyenda. El manual dice «se cree ampliamente»; Mitchell la considera poco más que un cuento. La primera descripción de las 12 rutinas es de 1858.", t:"no"},
 {tema:"Yijinjing", q:"¿Qué formas piden más progresión (rango corto primero)?", o:["La 1 y la 2","La 8 (sentadilla), 10 (arco inverso) y 11 (flexión profunda)","Ninguna","Solo la 3"], a:1, e:"Las de mayor exigencia en rodillas, espalda y equilibrio.", t:"seg"},
 {tema:"Tradición", q:"¿Qué significa «qigong»?", o:["Trabajo del qi","Danza de la luna","Boxeo suave","Meditación sentada"], a:0, e:"Qi = aliento o energía vital en el marco chino; gong = trabajo o habilidad."},
 {tema:"Tradición", q:"¿De qué tradición vienen los chakras?", o:["Daoísmo chino","Tantra indio","Medicina griega","Cristianismo copto"], a:1, e:"De tradiciones tántricas indias. Los dantian y meridianos son chinos: equipararlos es una síntesis moderna.", t:"trad"},
 {tema:"Tradición", q:"En el Rigveda, la palabra «cakra» significa…", o:["Centro de energía del cuerpo","Rueda (metáfora del poder de un rey)","Fuego sagrado","Flor de loto"], a:1, e:"Rueda. El sentido de «centro de energía» llega mucho después.", t:"trad"},
 {tema:"Tradición", q:"¿Dónde sitúa la CHQA el dantian inferior (como referencia)?", o:["En la coronilla","En el corazón","Unos 5 cm bajo el ombligo y hacia dentro","En los pies"], a:2, e:"Solo como referencia de atención, sin forzar sensaciones."},
 {tema:"Evidencia", q:"Según la revisión Cochrane de 2019, el tai chi…", o:["No tiene efecto sobre las caídas","Reduce el número de personas que se caen (en mayores)","Cura la osteoporosis","Sustituye a la medicación"], a:1, e:"RR 0,80 en 8 estudios con 2.677 personas. Ojo: es tai chi y en mayores.", t:"inv"},
 {tema:"Evidencia", q:"¿Qué concluye la revisión de 2023 sobre Baduanjin y función física?", o:["Está plenamente probado","Puede mejorar equilibrio, fuerza y capacidad cardiorrespiratoria, con evidencia limitada","No sirve para nada","Solo funciona en jóvenes"], a:1, e:"14 ensayos, 1.048 participantes. Los autores señalan muestras pequeñas y falta de cegamiento.", t:"inv"},
 {tema:"Evidencia", q:"Que respirar lento aumente la variabilidad cardiaca demuestra…", o:["Que el qi circula","Un efecto fisiológico medible de respirar despacio","Que los chakras existen","Nada"], a:1, e:"Una revisión de 223 estudios muestra aumentos de HRV vagal, sin hablar de qi.", t:"inv"},
 {tema:"Evidencia", q:"Un estudio dice que una práctica «mejora una puntuación». ¿Qué NO prueba?", o:["Que hubo una mejora medida","El mecanismo (por ejemplo, qi o meridianos)","Que el estudio se hizo","Nada de lo anterior"], a:1, e:"Un resultado no explica por qué ocurre. Muchos efectos pueden venir de moverse, respirar lento, atención y expectativa."},
 {tema:"Seguridad", q:"Notas opresión en el pecho durante la práctica. ¿Qué haces?", o:["Respiras más fuerte y sigues","Paras y consultas a un profesional","Cambias de vídeo","Lo interpretas como «el qi moviéndose»"], a:1, e:"Paras. Opresión en el pecho, mareo, dolor agudo o molestia que persiste: consulta sanitaria.", t:"seg"},
 {tema:"Seguridad", q:"¿Qué hacer con la respiración en las pausas de un movimiento?", o:["Retenerla","Seguir respirando natural","Hacerla muy rápida","Respirar solo por la boca"], a:1, e:"Nunca retener el aire.", t:"seg"},
 {tema:"Seguridad", q:"Haces respiración acelerada en otro trabajo intenso. ¿Qué haces con el qigong?", o:["Lo mezclas en la misma sesión","Lo separas en otro momento y lo practicas suave","Respiras aún más fuerte","Lo haces con los ojos cerrados y sin pausas"], a:1, e:"Criterio de prudencia de este curso: el qigong es respiración natural y suave; no lo uses para profundizar estados.", t:"seg"},
 {tema:"Criterio", q:"Un vídeo promete «curar la diabetes con esta serie». ¿Qué haces?", o:["Lo compartes","Pides fuentes; sin ellas lo tratas como publicidad","Compras el curso","Lo practicas el doble"], a:1, e:"Desconfianza por defecto: las afirmaciones de curación sin estudios no son evidencia."},
 {tema:"Criterio", q:"¿Por qué conviene grabarte?", o:["Para subirlo a redes","Porque nadie ve tu postura desde fuera, y la grabación permite corregirla","Para ganar XP","Por obligación"], a:1, e:"No puedo ver tu postura. Un vídeo de frente y otro de perfil ayudan mucho."}
];

window.MITOS = [
 {s:"El tai chi reduce el número de personas mayores que sufren caídas.", v:"inv", e:"Cochrane 2019: RR 0,80 en 8 estudios (certeza alta según el resumen)."},
 {s:"El qi circula por los meridianos.", v:"trad", e:"Es el marco de la medicina china. No se ha identificado una estructura anatómica propia de los meridianos."},
 {s:"Los chakras son órganos energéticos que se pueden medir.", v:"no", e:"Son símbolos de meditación de tradiciones tántricas. No hay evidencia de que existan como estructuras."},
 {s:"Bodhidharma creó el Yijinjing en Shaolin.", v:"no", e:"Leyenda sin comprobar. La primera descripción de las 12 rutinas modernas es del siglo XIX (Pan Wei, 1858)."},
 {s:"Respirar despacio aumenta la variabilidad cardiaca ligada al nervio vago.", v:"inv", e:"Revisión de 223 estudios (2022): aumento de HRV vagal con respiración lenta voluntaria."},
 {s:"El Baduanjin cura la osteoporosis y la esclerosis coronaria.", v:"no", e:"Lo afirma el prólogo de un manual sin citar estudios. No se ha demostrado."},
 {s:"Los colores del arcoíris de los chakras son antiguos.", v:"no", e:"Son una aportación occidental del siglo XX (Leadbeater, 1927); la lista completa de colores y cualidades aparece junta hacia 1977, según Leland."},
 {s:"El Baduanjin se atribuye tradicionalmente a la dinastía Song.", v:"trad", e:"Así lo cuenta la tradición; el propio manual reconoce «gran controversia» sobre su origen."},
 {s:"Las líneas de Myers son cadenas reales demostradas en el cuerpo vivo.", v:"no", e:"Myers escribe que no son una ciencia establecida."},
 {s:"Cuanta más flexibilidad, mejor.", v:"no", e:"La hipermovilidad se asocia a problemas; el rango funcional importa. Si eres muy flexible, no fuerces extremos."},
 {s:"El Yijinjing mejora la prueba de levantarse de la silla en mayores de 60, aunque con certeza baja.", v:"inv", e:"Revisión de 2024: 10 ensayos, 590 personas; efecto grande, certeza GRADE baja."},
 {s:"Sentir calor u hormigueo en la práctica prueba que el qi fluye.", v:"no", e:"Son sensaciones frecuentes de la relajación; no demuestran flujo ni progreso. Útiles solo para el diario."},
 {s:"Mitchell recomienda profesor presencial para el nei gong profundo.", v:"trad", e:"Es una recomendación de su tradición y de este curso para la Fase 5."},
 {s:"El tejido conectivo responde a la carga regular y se renueva lentamente.", v:"inv", e:"Hay base científica sobre la adaptación del colágeno; los plazos concretos (6-24 meses) son pauta de los autores."}
];

window.LECCIONES = [
 {t:"Un parque, hace casi dos mil años", tag:"inv", idea:"El qigong moderno tiene antepasados: los ejercicios de «daoyin».",
  txt:["En los años 70 se encontró en una tumba Han de Changsha una lámina con figuras practicando posturas. El manual de la CHQA señala que al menos cuatro se parecen a las del Baduanjin. Es un dato histórico real.","Lo que no sabemos es qué buscaban esas personas ni qué efectos tenían. Que algo sea antiguo no lo hace eficaz, ni lo contrario."],
  prueba:"Imagina que el movimiento que haces hoy lo hacía alguien hace 2.000 años. ¿Qué cambió? ¿Qué no?"},
 {t:"Los tres tesoros", tag:"trad", idea:"Jing, qi y shen: tres capas de un mismo mapa.",
  txt:["La tradición describe tres «tesoros»: la esencia (la base y la vitalidad de fondo), la energía-aliento y el espíritu o mente. El trabajo interno iría de lo denso a lo sutil.","Es un lenguaje, no una medición. Sirve para entender lo que dicen los libros y para ordenar tu atención: cuerpo, respiración, mente."],
  prueba:"Dedica un minuto a notar el cuerpo, otro la respiración y otro la mente. ¿Cuál se mueve más?"},
 {t:"Arraigo: la regla de la miel", tag:"mine", idea:"Relajar hacia abajo sin colapsar.",
  txt:["El taichi y el qigong repiten una idea: relájate «hacia abajo», como miel que desciende en un frasco, pero sin derrumbarte. Wayne la llama sung; Cohen, fang song.","Es un trabajo activo: estar de pie ya es hacer algo. Si tienes los hombros en las orejas, no estás relajado, aunque estés quieto."],
  prueba:"De pie, suelta hombros, mandíbula y manos. Nota el peso en la planta de los pies."},
 {t:"El centro: dantian y respiración", tag:"trad", idea:"Un punto de atención unos 5 cm bajo el ombligo.",
  txt:["El dantian inferior es el centro más usado. En la práctica, es un lugar donde llevar la atención y desde donde mover la cintura.","Respiración abdominal natural: al inhalar, el abdomen se expande sin esfuerzo; al exhalar, vuelve. Nada de forzar ni retener."],
  prueba:"Pon una mano bajo el ombligo y respira cinco veces notando cómo sube y baja."},
 {t:"La rueda: de dónde vienen los chakras", tag:"trad", idea:"Una idea india con una historia larga y una ropa occidental moderna.",
  txt:["«Cakra» significa rueda y en el Rigveda es una metáfora del poder. Los centros del cuerpo aparecen en textos tántricos medievales; el modelo de seis más la coronilla se asentó en los siglos X al XVI.","Los siete colores y muchas cualidades actuales son del siglo XX. Equipararlos con los dantian chinos es una síntesis moderna. Úsalos como símbolos de meditación, no como anatomía."],
  prueba:"Mira el mapa del cuerpo en «Mapa» y pregunta: ¿qué dice la tradición, qué dice la ciencia, qué infiero yo?"},
 {t:"La red: fascia y Myers con honestidad", tag:"no", idea:"Una idea útil sin prometer más de lo que sabemos.",
  txt:["La fascia es el tejido conectivo que envuelve y conecta. Que responde a la carga y se adapta despacio tiene respaldo. Que las líneas de Myers sean cadenas funcionales demostradas, no.","Su propio autor lo reconoce. Aun así, los mapas son útiles para fijar la atención: ¿dónde noto la espiral cuando giro?"],
  prueba:"Haz la pieza 5 despacio y nota cómo la pelvis y la cabeza se mueven en sentidos opuestos."},
 {t:"Cómo leer un estudio en tres minutos", tag:"inv", idea:"Tres preguntas rápidas antes de creerte un titular.",
  txt:["1) ¿Cuántas personas y de qué edad? Casi todo lo de qigong es en mayores de 60. 2) ¿Hubo grupo de comparación y azar? 3) ¿Qué certeza dan los propios autores (GRADE, heterogeneidad)?","Si un estudio dice que algo «mejora una puntuación», no te dice por qué. Y si los resultados son muy dispares entre estudios (heterogeneidad alta), confía menos."],
  prueba:"Abre la página de Evidencia y elige una revisión. Encuentra su número de participantes y su límite principal."},
 {t:"Cuidado con el maestro", tag:"mine", idea:"El criterio es tu mejor protección.",
  txt:["Un buen profesor explica errores, adapta a tu cuerpo y no promete curaciones. Un mal vendedor promete cambios en órganos y cobra por secretos.","Mitchell, que enseña nei gong, recomienda profesor presencial para lo profundo; Wayne también valora la corrección en persona. Los vídeos son un buen apoyo, no un sustituto."],
  prueba:"Elige un vídeo de la página de Vídeos y aplícale los ocho criterios."},
 {t:"Presencia: interocepción", tag:"mine", idea:"Sentir el cuerpo desde dentro se entrena.",
  txt:["La interocepción es la percepción de las señales internas: latido, respiración, tensión. Entrenarla es la parte «meditativa» del qigong que más enlaza con tus otras prácticas.","No busques estados. Busca precisión: dónde hay tensión, dónde hay calma, qué cambia al exhalar."],
  prueba:"Después de la próxima sesión, anota tres sensaciones físicas concretas, sin interpretarlas."},
 {t:"Tu laboratorio: el experimento n=1", tag:"mine", idea:"Medir antes y después para saber qué te sirve a ti.",
  txt:["Un experimento de una sola persona no prueba causa y efecto, pero te da datos propios: silla en 30 segundos, equilibrio a una pierna, pulso en reposo, calma y sueño.","Mide en la semana 0, 4 y 8. Si algo mejora, anota qué más cambió en tu vida."],
  prueba:"Haz hoy la medición de la semana 0 y regístrala en el diario."},
 {t:"Seguridad: el arte de parar", tag:"seg", idea:"Saber parar es parte de la práctica.",
  txt:["Dolor agudo, mareo, opresión en el pecho o una molestia que persiste: se para y se consulta. No hay «limpieza» que justifique seguir.","Regla del 70 %, sin retener el aire, mandíbula suelta, rodillas alineadas. Y grábate: yo no puedo ver tu postura."],
  prueba:"Repasa la página de Seguridad y escribe tus tres señales personales de parar."}
];

window.RUTINAS = [
 {id:"r5", n:"Despertar · 5 min", ap:"Cuando tengas poco tiempo.", pasos:[
  {t:"De pie, respira natural y suelta hombros y mandíbula", s:60},
  {t:"Pieza 1 · Sostener el cielo (3 veces)", s:75},
  {t:"Pieza 3 · Elevar un brazo (2 por lado)", s:75},
  {t:"Pieza 8 · Elevarse sobre las puntas (7 veces, aterriza suave)", s:60},
  {t:"Cierre: manos sobre el bajo abdomen, respiración natural", s:30}]},
 {id:"r10", n:"Base · 10 min", ap:"Fase 1.", pasos:[
  {t:"Posición preparatoria: regula la respiración 6 a 9 veces", s:60},
  {t:"Pieza 1 · Sostener el cielo", s:90},
  {t:"Pieza 2 · Tensar el arco (poco rango, 70 %)", s:120},
  {t:"Pieza 3 · Elevar un brazo", s:90},
  {t:"Pieza 4 · Mirar hacia atrás (solo la cabeza)", s:90},
  {t:"Descanso de pie, sintiendo el peso", s:60},
  {t:"Cierre y frotado de palmas", s:60}]},
 {id:"r15", n:"Forma completa · 15 min", ap:"Fase 2 en adelante.", pasos:[
  {t:"Calentar: verter el peso de un pie a otro y balancear los brazos", s:90},
  {t:"Preparación", s:45},
  {t:"Piezas 1 a 4", s:240},
  {t:"Piezas 5 y 6", s:180},
  {t:"Piezas 7 y 8", s:150},
  {t:"Cierre y descanso de pie", s:105}]},
 {id:"r20", n:"Baduanjin y presencia · 20 min", ap:"Cuando ya no sea nuevo.", pasos:[
  {t:"De pie 3 minutos: peso en los pies, hombros caídos", s:180},
  {t:"Forma completa (piezas 1 a 8)", s:660},
  {t:"Quietud de pie: sigue la respiración, sin buscar nada", s:180},
  {t:"Cierre y notas mentales para el diario", s:180}]},
 {id:"y10", n:"Yijinjing · 10 min", ap:"Fase 4.", pasos:[
  {t:"Preparación de pie y respiración natural", s:60},
  {t:"Formas 1 a 3 (Wei Tuo)", s:180},
  {t:"Las dos formas nuevas de la semana, con rango corto", s:240},
  {t:"Cierre: manos del cielo al abdomen, 3 veces", s:120}]},
 {id:"p3", n:"Pausa de oficina · 3 min", ap:"Para soltar tensión durante el día.", pasos:[
  {t:"Levántate, suelta hombros y mandíbula, respira natural", s:45},
  {t:"Pieza 1 · Sostener el cielo (3 veces)", s:60},
  {t:"Pieza 4 · Mirar hacia atrás, muy suave", s:45},
  {t:"Tres respiraciones largas sintiendo los pies", s:30}]}
];

window.PLAN16 = [
 [1,"Base","Postura de pie, preparación y pieza 1 y 2 del Baduanjin."],
 [2,"Base","Piezas 3 y 4. Repasa 1 y 2. Respiración natural."],
 [3,"Forma completa","Piezas 5 y 6. Cuidado con la inclinación (70 %)."],
 [4,"Forma completa","Piezas 7 y 8. Primera forma completa."],
 [5,"Coordinación","Del suelo a la mano: nota la secuencia en las piezas 2 y 7."],
 [6,"Coordinación","Kua y rodillas: grábate de frente y de perfil."],
 [7,"Coordinación","Iniciación desde el centro con la pieza 5; calentamiento tipo «verter y balancear»."],
 [8,"Coordinación","Medición de la semana 4 del experimento; repaso general."],
 [9,"Yijinjing","Formas 1 y 2."],
 [10,"Yijinjing","Formas 3 y 4."],
 [11,"Yijinjing","Formas 5 y 6."],
 [12,"Yijinjing","Formas 7 y 8 (sentadilla creciente)."],
 [13,"Yijinjing","Formas 9 y 10 con rango corto."],
 [14,"Yijinjing","Formas 11 y 12."],
 [15,"Integración","Serie completa de Yijinjing y Baduanjin alternas."],
 [16,"Decisión","Medición final, revisión de la ruta y elegir camino con profesor."]
];

window.LOGROS = [
 {id:"l1", i:"🌱", n:"Primera semilla", d:"Escribe tu primera entrada de diario.", f:S=>S.diary.length>=1},
 {id:"l2", i:"🔥", n:"Racha de tres", d:"Entradas de diario en tres días distintos.", f:S=>new Set(S.diary.map(d=>d.fecha)).size>=3},
 {id:"l3", i:"📓", n:"Doce entradas", d:"Completa 12 entradas de diario.", f:S=>S.diary.length>=12},
 {id:"l4", i:"🎯", n:"Ojo de lince", d:"Saca 8 o más en un quiz de 10 preguntas.", f:S=>(S.quizBest||0)>=8},
 {id:"l5", i:"⚖️", n:"Detector de humo", d:"Acierta 10 mitos en una ronda.", f:S=>(S.mitosBest||0)>=10},
 {id:"l6", i:"🔎", n:"Investigador", d:"Marca 5 tareas por investigar.", f:S=>Object.values(S.tareas).filter(Boolean).length>=5},
 {id:"l7", i:"🎬", n:"Crítico de cine", d:"Evalúa 3 vídeos con los criterios.", f:S=>Object.values(S.videoEval).filter(Boolean).length>=3},
 {id:"l8", i:"⏱️", n:"Cinco sesiones", d:"Completa 5 sesiones con el cronómetro.", f:S=>(S.sesiones||0)>=5},
 {id:"l9", i:"💡", n:"Estudiante", d:"Lee 5 mini-lecciones.", f:S=>Object.keys(S.leidas||{}).length>=5},
 {id:"l10", i:"🧭", n:"Mitad de camino", d:"Llega a 40 puntos en la ruta.", f:(S,sc)=>sc>=40},
 {id:"l11", i:"🏔️", n:"Llegaste al 80", d:"Completa los 80 puntos de la ruta.", f:(S,sc)=>sc>=80}
];
