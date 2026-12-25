// Pilares del 0→80. Los puntos suman 80. Cada criterio se marca a mano (se guarda en tu navegador).
window.PILARES = [
 {id:"bdj", icon:"🌀", nombre:"Práctica de Baduanjin", pts:20, items:[
  {id:"bdj1", p:5, t:"Hago los movimientos 1 a 4 de memoria, sin tensión en los hombros y sin molestias"},
  {id:"bdj2", p:5, t:"Hago los movimientos 5 a 8 de memoria, sin forzar rangos"},
  {id:"bdj3", p:5, t:"Hago la forma completa con la respiración acompasada", s:"Primero respiración natural; la coordinación llega después."},
  {id:"bdj4", p:5, t:"Cuatro semanas seguidas practicando 3-4 días por semana"}]},
 {id:"yjj", icon:"🐉", nombre:"Práctica de Yijinjing", pts:10, items:[
  {id:"yjj1", p:3, t:"Ejercicios 1 a 3 (Wei Tuo) fluidos"},
  {id:"yjj2", p:3, t:"Ejercicios 4 a 7 (torsiones y equilibrio) con rango cómodo"},
  {id:"yjj3", p:4, t:"Ejercicios 8 a 12 completos, adaptando la profundidad sin complejos"}]},
 {id:"cue", icon:"🦴", nombre:"Cuerpo y coordinación", pts:10, items:[
  {id:"cue1", p:3, t:"Pliego desde la ingle (kua) y mis rodillas siguen la línea de los pies"},
  {id:"cue2", p:4, t:"Noto y describo la secuencia pies → cadera → manos, sin tirones"},
  {id:"cue3", p:3, t:"Aplico la regla del 70 %: nunca al máximo de rango ni de esfuerzo"}]},
 {id:"res", icon:"🌬️", nombre:"Respiración y atención", pts:10, items:[
  {id:"res1", p:3, t:"Respiro por el abdomen de forma natural, sin forzar ni retener"},
  {id:"res2", p:3, t:"Me quedo de pie 5 minutos, relajado y atento, sin tensión"},
  {id:"res3", p:4, t:"Cuatro semanas de diario con atención al cuerpo (dónde noto tensión, calma, calor, peso)"}]},
 {id:"teo", icon:"📜", nombre:"Teoría tradicional", pts:10, items:[
  {id:"teo1", p:3, t:"Explico qi, jing, shen y los tres dantian como marco de la tradición"},
  {id:"teo2", p:4, t:"Sé de dónde vienen meridianos y chakras, en qué se diferencian y qué NO está demostrado"},
  {id:"teo3", p:3, t:"Comparo la versión CHQA del Baduanjin con la de Cohen y entiendo por qué difieren"}]},
 {id:"evi", icon:"🔬", nombre:"Evidencia y criterio", pts:10, items:[
  {id:"evi1", p:4, t:"He leído el resumen y las limitaciones de 3 revisiones de la tabla de evidencia"},
  {id:"evi2", p:3, t:"He evaluado 3 vídeos con la lista de criterios"},
  {id:"evi3", p:3, t:"Sé explicar en 5 frases qué está respaldado, qué es tradición y qué no está demostrado"}]},
 {id:"dia", icon:"📓", nombre:"Constancia y experimento", pts:10, items:[
  {id:"dia1", p:4, t:"12 entradas de diario"},
  {id:"dia2", p:6, t:"Completo el experimento personal de 8 semanas (n=1) y analizo mis datos"}]}
];

window.NIVELES = [
 {min:0, nombre:"Semilla", txt:"Empiezas. Lo único que importa ahora es repetir sin prisa."},
 {min:10, nombre:"Raíz", txt:"El cuerpo recuerda las formas. Arraigo y paciencia."},
 {min:25, nombre:"Tronco", txt:"Ya coordinas. Aparece la sensación de que el movimiento nace abajo."},
 {min:40, nombre:"Ramas", txt:"Practicas y entiendes por qué. La teoría empieza a conectar."},
 {min:55, nombre:"Flor", txt:"Criterio propio: sabes qué es evidencia, qué es tradición y qué te sirve."},
 {min:70, nombre:"Fruto", txt:"Conocedor que lo aplica en sí mismo. Estás llegando al 80."}
];

window.FASES = [
 {id:1, nombre:"Base", sem:"semanas 1-2 (orientativo)", obj:"Postura de pie, rodillas sueltas, respiración natural y los movimientos 1 a 4 del Baduanjin.", paso:"Los hago de memoria, sin tensión en los hombros y sin molestias."},
 {id:2, nombre:"Forma completa", sem:"semanas 3-4", obj:"Movimientos 5 a 8 del Baduanjin y forma completa.", paso:"Hago la forma completa con la respiración acompasada."},
 {id:3, nombre:"Coordinación", sem:"semanas 5-8", obj:"El movimiento nace en los pies, pasa por la cadera y llega a las manos. Teoría de fascias y cadenas: qué se sabe y qué no.", paso:"Noto y describo la secuencia, sin tirones."},
 {id:4, nombre:"Yijinjing", sem:"semanas 9-16", obj:"Los 12 ejercicios, dos cada semana o cada dos semanas según te vaya.", paso:"Forma completa fluida."},
 {id:5, nombre:"Elegir camino", sem:"después", obj:"Taichi, trabajo con compañero o nei gong con profesor presencial.", paso:"Decisión informada, con profesor."}
];
