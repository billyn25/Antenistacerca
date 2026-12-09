// Consultas y escenarios de diagnóstico, no afirmaciones sobre trabajos o averías actuales.
// Referencia editorial interna: RD 250/2025, anexos I y II; consulta histórica de
// la Oficina del Espectador de Castilla-La Mancha (21/10/2024) sobre pérdida de CMM
// en Azuqueca. No se atribuye una causa confirmada a esa consulta.
// Satélite: https://television.digital.gob.es/television-digital/tdt/sattdt
// https://www.astratv.es/lista-de-canales, https://www.astratv.es/
// https://www.hispasat.com/es/soluciones-y-servicios/video/distribucion
export const guideRoute='/guias/cmm-telemadrid-corredor-henares/';
export const guideDate='2026-12-09';
export const guideTitle='No veo Castilla-La Mancha TV o Telemadrid: guía de TDT en el Corredor del Henares';
export const guideDescription='Qué comprobar si desaparece CMM o Telemadrid, cómo se diferencian las frecuencias de Madrid y Guadalajara, cuándo revisar la antena y alternativas con Hispasat y ASTRA TV.';
export const localCases=[
 ['guadalajara/azuqueca-de-henares','¿No ves Castilla-La Mancha TV pero sí las demás cadenas?',
  'Azuqueca figura en el área estatal de Madrid: La 1 y Teledeporte se planifican en UHF 33, mientras que en Alovera corresponden al UHF 29. Eso no significa que CMM no pueda recibirse en tu domicilio.',
  'Si CMM ha desaparecido pero las cadenas nacionales siguen funcionando, comprueba si también falta en otra toma o en el portal. No cambies la orientación para recuperar una sola cadena sin valorar qué señales reciben los demás televisores.'],
 ['guadalajara/alovera','¿Por qué se ve CMM y falla La 1 en Alovera?',
  'En el área Guadalajara, CMM corresponde al múltiple autonómico UHF 28 y RGE1 al UHF 29. Son contiguos, no la misma frecuencia. Una recepción fuerte de uno no demuestra que el otro llegue con suficiente calidad.',
  'Si también fallan La 2, Clan y Teledeporte, anota ese patrón. El técnico puede medir ambos canales por separado antes de ajustar la amplificación.'],
 ['guadalajara/guadalajara','¿Solo desaparece CMM tras ajustar una central de antena?',
  'Si el problema empieza después de una intervención en la cabecera, indica si la lista conserva Castilla-La Mancha TV y qué otros grupos continúan funcionando. En Guadalajara el múltiple autonómico se planifica en UHF 28.',
  'Comparamos la señal que entra con la que sale hacia las viviendas para comprobar si el grupo autonómico se está distribuyendo correctamente; no basta con que el resto de la televisión esté visible.'],
 ['guadalajara/cabanillas-del-campo','¿Una TV encuentra CMM y otra solo los canales nacionales?',
  'En Cabanillas del Campo, el área de Guadalajara tiene RGE1 en UHF 29 y el múltiple autonómico en UHF 28. Distingue si las pantallas usan la misma toma de antena o receptores diferentes.',
  'Con el mismo cable y una toma que funciona se puede acotar una diferencia de receptor, lista de canales o distribución, sin desmontar elementos de la instalación.'],
 ['guadalajara/marchamalo','¿CMM se congela cuando las cadenas nacionales siguen estables?',
  'El grupo autonómico de referencia es UHF 28. La intensidad que muestra el televisor no basta para decidir si hay buena recepción: una señal fuerte con errores también puede provocar congelaciones.',
  'Apunta si ocurre a determinadas horas y si el fallo coincide en varias tomas. Comprobar la calidad de ese múltiple y su recorrido resulta más útil que aumentar la ganancia de toda la instalación.'],
 ['guadalajara/villanueva-de-la-torre','¿Te aparece Telemadrid pero no encuentras CMM?',
  'Villanueva de la Torre pertenece al área estatal de Madrid. La recepción terrestre de una autonómica de otra comunidad depende del repetidor y de la orientación efectiva de la antena.',
  'Si ya recibes bien el resto de cadenas, conserva la lista y explica qué autonómica quieres añadir. Se estudia si es viable recibir ambas sin perjudicar las que ya tienes.'],
 ['guadalajara/quer','¿Cambió la lista de cadenas al conectar otra televisión?',
  'Quer pertenece al área Guadalajara, con RGE1 planificado en UHF 29. El autoajuste de dos aparatos puede guardar diferentes versiones de la misma cadena cuando llegan señales de distintos centros.',
  'Compara los nombres y, si tu aparato lo permite, la frecuencia que aparece en la información del canal. Si hay duplicados, no confundas la versión memorizada con una avería general.'],
 ['guadalajara/chiloeches','¿Por qué tu vecino recibe una autonómica distinta?',
  'Chiloeches está asignado al área estatal de Madrid. Aun dentro de una misma localidad, el relieve, la orientación, el edificio y la instalación pueden dar lugar a recepciones diferentes de las autonómicas.',
  'Antes de copiar el ajuste de otra vivienda, identifica si compartís antena. En un sistema independiente se valora qué señal llega a tu dirección y si se puede mejorar sin perder los canales que ya ves.'],
 ['guadalajara/yebes','¿CMM falta en varias viviendas de un bloque de Valdeluz?',
  'Si vives en Valdeluz y la instalación es comunitaria, interesa saber si otros portales o bloques reciben correctamente el grupo autonómico. Yebes pertenece al área Guadalajara, pero cada cabecera puede estar ajustada de forma distinta.',
  'Facilita el portal, las cadenas ausentes y cuándo empezó el fallo. La comparación entre edificios no sustituye la medición en la cabecera de tu comunidad.'],
 ['guadalajara/casar-el','¿Se puede añadir Castilla-La Mancha TV a la instalación de una urbanización?',
  'El Casar figura en el área estatal de Madrid. Tanto en una vivienda como en una urbanización, una antena existente puede estar orientada para captar señales de Madrid y no ofrecer suficiente margen para la autonómica de Castilla-La Mancha.',
  'Indica el núcleo de población, las cadenas que ya ves y cuántas tomas hay. Si no hay señal terrestre aprovechable, estudiaremos SAT-TDT o ASTRA TV según los requisitos del servicio, o el acceso oficial por internet.'],
 ['guadalajara/torrejon-del-rey','¿Recibes dos versiones de una cadena y una se pixela?',
  'Torrejón del Rey pertenece al área estatal de Madrid. Si en tu vivienda llegan además emisiones de la zona de Guadalajara, el receptor puede encontrar duplicados con calidades diferentes.',
  'Anota qué versión falla y si ocurre en todos los aparatos. Antes de ordenar o borrar canales, conviene comprobar qué múltiple está recibiendo cada televisor.'],
 ['guadalajara/yunquera-de-henares','¿La autonómica desaparece al encender otro televisor?',
  'En Yunquera de Henares, el área Guadalajara tiene UHF 28 para el grupo autonómico. Si el fallo coincide con el uso de otra toma, conviene estudiar si existe un problema de reparto, conexión o alimentación compartida.',
  'Indica qué dos aparatos están conectados, qué cadenas desaparecen y si vuelven al apagar uno. No conectes un amplificador adicional sin comprobar antes la instalación.'],
 ['madrid/alcala-de-henares','¿Se puede recibir Castilla-La Mancha TV en una comunidad de Alcalá?',
  'Telemadrid y laOtra se planifican en el múltiple autonómico UHF 38 del área Madrid. La posibilidad de incorporar CMM por antena requiere comprobar si llega una señal aprovechable de Castilla-La Mancha.',
  'Si hay una cabecera colectiva, no basta con que una antena detecte el canal: debe distribuirse correctamente a las tomas. Consulta también el trabajo de central comunitaria realizado en Alcalá antes de plantear un cambio.'],
 ['madrid/meco','¿Puedo seguir viendo Telemadrid y añadir CMM?',
  'Meco está en el área estatal de Madrid. La proximidad con Guadalajara no garantiza que las dos señales autonómicas sean utilizables desde la misma antena.',
  'Si quieres conservar Telemadrid y añadir CMM, facilita al técnico las cadenas que ya recibes, si dispones de una o dos antenas y cuántas tomas alimentan. Se valora la captación y el reparto como conjunto.'],
];
export const symptoms=[
 ['No aparece CMM en la lista','Si antes la veías y los demás canales funcionan, comprueba primero si hay una entrada duplicada o una lista desactualizada. Con recepción estable, realiza una búsqueda automática una vez.'],
 ['CMM aparece, pero dice «sin señal»','Anota si también se corta en otra toma. Un canal memorizado no demuestra que el múltiple esté llegando con calidad suficiente. Repetir la búsqueda durante una avería puede borrar programas que ya estaban guardados.'],
 ['Solo falla en tu vivienda','Si el vecino comparte antena y recibe bien, prueba el latiguillo o la toma con otro receptor si es posible. No es una prueba definitiva, pero orienta la revisión al tramo interior.'],
 ['Falla a varios vecinos','Si todos pierden el mismo grupo, comunica la incidencia al administrador: especifica cadenas, hora y portales afectados. La cabecera o la recepción común pueden necesitar revisión.'],
 ['Desaparecen CMM y varias cadenas de RTVE','Comprueba si también faltan La 2, Canal 24 Horas, Clan y Teledeporte. En el área Guadalajara el UHF 28 autonómico está junto al UHF 29 estatal, pero cada múltiple debe medirse por separado.'],
 ['Quieres ver las dos autonómicas','Antes de comprar otra antena, indica qué señales ya recibes. Si no hay captación terrestre aprovechable de ambas desde tu vivienda, una alternativa es el acceso oficial por internet con un equipo compatible.']
];
