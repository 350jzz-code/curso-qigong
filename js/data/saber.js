// Chakras, dantian y mapa de relaciones. Cada fila lleva su etiqueta de certeza.
window.CHAKRAS = [
 {id:"c1", nom:"Muladhara", es:"Raíz", y:455, col:"#ff6b5b", zona:"Base de la columna / periné", trad:"En las tradiciones tántricas indias, base de la energía (kundalini) enroscada. Asociado con supervivencia y arraigo.", dant:"Cercano al suelo pélvico; en el marco chino, el punto huiyin (Ren 1).", mov:"Pose de caballo, enraizar los pies (Baduanjin 2, 5, 7; Yijinjing 8)."},
 {id:"c2", nom:"Svadhisthana", es:"Sacro", y:418, col:"#ff9a4d", zona:"Bajo vientre / sacro", trad:"Asociado con emoción, placer y fluidez.", dant:"Se suele equiparar al dantian inferior (unos 5 cm bajo el ombligo según la CHQA).", mov:"Movimientos de cadera y pelvis (Baduanjin 5 y 6)."},
 {id:"c3", nom:"Manipura", es:"Plexo solar", y:378, col:"#f6c453", zona:"Zona del ombligo / estómago", trad:"Asociado con voluntad, fuego digestivo, identidad.", dant:"Solapa con el dantian inferior (zona del abdomen).", mov:"Respiración abdominal natural; centro de la cintura (Baduanjin 7)."},
 {id:"c4", nom:"Anahata", es:"Corazón", y:320, col:"#2de0b0", zona:"Centro del pecho", trad:"Asociado con compasión y relación con los demás.", dant:"Se suele equiparar al dantian medio (zona de Danzhong).", mov:"Apertura de pecho (Baduanjin 1 y 2; Yijinjing 1, 2, 6)."},
 {id:"c5", nom:"Vishuddha", es:"Garganta", y:268, col:"#5ac8fa", zona:"Garganta / cuello", trad:"Asociado con expresión y comunicación.", dant:"Sin equivalente directo en los tres dantian.", mov:"Alargar el cuello, mirar atrás (Baduanjin 4; Yijinjing 11)."},
 {id:"c6", nom:"Ajna", es:"Entrecejo", y:228, col:"#7b8cff", zona:"Entre las cejas", trad:"Asociado con intuición y visión interior.", dant:"Se suele equiparar al dantian superior (yintang).", mov:"Mirada suave y presente; en general, atención serena."},
 {id:"c7", nom:"Sahasrara", es:"Coronilla", y:190, col:"#a78bfa", zona:"Coronilla", trad:"Asociado con conciencia expandida y unión.", dant:"Punto baihui (Du 20) en el marco chino.", mov:"«Cabeza suspendida de un hilo» en la postura de pie (principio de alineación)."}
];

window.DANTIAN = [
 {id:"d1", nom:"Dantian inferior", y:395, zona:"Bajo vientre, unos 5 cm bajo el ombligo y profundo", txt:"El centro más trabajado en qigong y taichi. Respirar hacia él es la base: abdomen que se expande suave al inhalar, sin esfuerzo."},
 {id:"d2", nom:"Dantian medio", y:322, zona:"Centro del pecho", txt:"Asociado a la respiración y a las emociones; en el marco chino, al «shen» en su aspecto de corazón."},
 {id:"d3", nom:"Dantian superior", y:228, zona:"Entre las cejas / centro de la cabeza", txt:"Asociado a la mente y a la visión interior. Su trabajo es avanzado y se aconseja con profesor."}
];

window.TRES_TESOROS = [
 {n:"Jing", t:"Esencia", d:"La base material y la vitalidad de fondo. En el marco tradicional se «gasta» con el esfuerzo excesivo y la falta de descanso."},
 {n:"Qi", t:"Energía, aliento", d:"La energía que anima y circula. Puede traducirse también como «aliento» o «influencia vital». No existe una medición científica que la identifique como una sustancia física."},
 {n:"Shen", t:"Espíritu, mente", d:"La conciencia, la presencia, la claridad mental. En el trabajo interno, el objetivo tradicional es refinarlo."}
];

window.FLUJOS = [
 {n:"Subir y bajar", d:"Elevar (Baduanjin 1, 3, 8) y descender o asentar (Baduanjin 6, Yijinjing 8). La tradición habla de qi que asciende y desciende; en la práctica se nota como carga y descarga del peso, apertura y asentamiento.", tag:"trad"},
 {n:"Abrir y cerrar", d:"Abrir pecho y hombros al subir los brazos, recoger al bajar. Es un principio de forma de todos los ejercicios.", tag:"trad"},
 {n:"Torsión y espiral", d:"Rotación de cintura con la pelvis opuesta a la cabeza (Baduanjin 5, Yijinjing 4, 5, 7, 12). Biomecánicamente, es coordinación de rotación y contrabalanceo.", tag:"mine"},
 {n:"Del suelo a la mano", d:"El movimiento nace en los pies, pasa por la cadera y se expresa en las manos. Es un principio de integración estructural en taichi (Wayne) y de iniciación proximal en el entrenamiento fascial (Schleip, Müller).", tag:"mine"},
 {n:"Órbita microcósmica", d:"Circulación del qi por el canal Du (espalda, sube) y el Ren (frente, baja). Es práctica avanzada de nei gong; no se trabaja en este curso salvo con profesor presencial.", tag:"trad"}
];

window.CORRESP_AVISO = "Los chakras son un sistema indio (tántrico, con siete centros desde textos de los siglos X-XVI) y los dantian y meridianos son chinos (daoísmo y medicina china). Equipararlos es una síntesis moderna, no un hecho: úsala como mapa de atención, no como anatomía. No hay evidencia científica de que los chakras existan como estructuras.";

window.HISTORIA_CHAKRA = [
 "La palabra «cakra» aparece en el Rigveda con el sentido de «rueda» (metáfora del poder de un rey), no como centro de energía.",
 "Las Upanishads hablan de canales (nadi) pero no de chakras. Textos tántricos budistas del siglo VIII (p. ej. Hevajra Tantra) enumeran cuatro o cinco centros; los académicos discrepan en cuándo aparece la idea.",
 "El Kubjikamatatantra (siglos X-XI) describe cinco centros, ampliados luego a seis más la coronilla: el modelo 6+1 pasó a dominar en el hinduismo.",
 "Arthur Avalon (John Woodroffe) popularizó en Occidente ese modelo con «The Serpent Power» (1919), traducción del Ṣaṭ-cakra-nirūpaṇa de 1577.",
 "Los colores del arcoíris y gran parte de las cualidades que hoy se asocian a cada chakra son aportaciones occidentales del siglo XX (Leadbeater, 1927; según Kurt Leland, la lista completa de colores y cualidades aparece junta en 1977)."
];

window.PRINCIPIOS = [
 {t:"Sung (relajación activa)", d:"Relajar «hacia abajo» sin colapsar. Como miel que desciende en un frasco. Estar de pie sigue siendo un trabajo activo.", fuente:"Wayne (Harvard); Cohen «fang song»"},
 {t:"Regla del 70 %", d:"Nunca estires ni sostengas al máximo de rango o esfuerzo. Perfecta para Baduanjin y Yijinjing.", fuente:"Wayne"},
 {t:"Kua (pliegue de la ingle)", d:"Pliega desde la ingle y no desde la zona lumbar; «siéntate, no hagas sentadilla». Protege rodillas y espalda.", fuente:"Wayne y Mitchell coinciden"},
 {t:"Rodillas", d:"Siguen la línea del centro del pie y no pasan de los dedos. Si duelen, mira primero la cadera.", fuente:"Wayne, Mitchell, CHQA"},
 {t:"Peso lleno y vacío", d:"Al trasladar el peso, presta atención a la pierna que se vacía y déjala descansar.", fuente:"Wayne"},
 {t:"Iniciación proximal", d:"El movimiento arranca desde el centro y las manos llegan después.", fuente:"Myers; Schleip y Müller"},
 {t:"Relajación + fuerza", d:"Fuerza solo en un instante, al cambiar de movimiento; el resto del tiempo, relajación.", fuente:"CHQA"},
 {t:"Progresión lenta", d:"El colágeno se renueva despacio; los cambios sólidos en tejido conectivo se miden en meses o años. Sin prisa.", fuente:"Myers; Schleip (guía de los autores, no resultado de ensayo)"}
];

window.PROTOCOLO_N1 = [
 {m:"Silla 30 segundos", c:"Número de levantadas completas de una silla en 30 s", cuando:"Semana 0, 4 y 8"},
 {m:"Equilibrio a una pierna", c:"Segundos que aguantas sobre una pierna, ojos abiertos (máx. 60 s)", cuando:"Semana 0, 4 y 8"},
 {m:"Frecuencia cardiaca en reposo", c:"Pulsaciones por minuto al despertar, sentado un minuto", cuando:"Cada mañana, media semanal"},
 {m:"Calma subjetiva", c:"0 a 10 antes y después de cada sesión", cuando:"Cada sesión"},
 {m:"Sueño", c:"Calidad subjetiva 0 a 10 por la mañana", cuando:"Diario"},
 {m:"Mapa de tensión", c:"Dónde noto tensión (cuello, hombros, mandíbula, lumbar...)", cuando:"Cada sesión (campo de texto)"}
];
