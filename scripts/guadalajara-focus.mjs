import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {updateDates} from './real-works.mjs';

// Cada caso plantea una consulta distinta; no se presenta como obra realizada.
export const localHelp = {
 'guadalajara': ['Guadalajara','¿La antena pierde señal cada vez que cambia el tiempo?',
  'Si la imagen se congela o desaparecen canales cuando sopla el viento, no basta con observar la intensidad que indica el televisor. Puede haber movimiento del soporte, una conexión deteriorada o una pérdida de margen en la recepción. Anota si vuelve la señal sin tocar nada y si sucede en varias tomas.',
  'En el trabajo fotografiado en Guadalajara sustituimos antena, amplificador de mástil, coaxial y fuente de alimentación. Consulta ese caso para ver qué elementos forman una instalación y pedir una revisión del conjunto.','#trabajo-antena-guadalajara','Ver el trabajo realizado'],
 'azuqueca-de-henares': ['Azuqueca de Henares','¿Faltan los mismos canales en varias viviendas?',
  'Antes de comprar otro amplificador para tu piso, pregunta a un vecino si pierde exactamente las mismas cadenas. Si ambos tienen la misma incidencia, indica al administrador qué canales son y desde cuándo; puede ayudar a localizar una avería de la distribución compartida.',
  'Si el vecino recibe bien y tú no, interesa comprobar la toma y el tramo interior. En una comunidad con varios portales, indica también cuál está afectado para acotar la revisión.','/comunidades/','Revisión de antenas comunitarias'],
 'alovera': ['Alovera','¿La televisión de una habitación funciona y la otra no?',
  'Si una toma ofrece imagen estable y otra presenta pixelaciones, no presupongas que hay que renovar la antena. Anota si los canales que fallan son los mismos y si has cambiado recientemente algún latiguillo o televisor.',
  'Cuando se pide una revisión, facilita el número de tomas y las que presentan el fallo. La comprobación de la distribución puede evitar sustituir un equipo sin necesidad.','#reparacion','Revisión de amplificación y distribución'],
 'cabanillas-del-campo': ['Cabanillas del Campo','Televisión en una vivienda, local o nave: ¿cuántos puntos necesitan señal?',
  'Si necesitas instalar televisión en varias dependencias, indica dónde están las pantallas y si se usarán simultáneamente. Una sola salida junto a la antena no basta para valorar un reparto con varios recorridos.',
  'Antes de comprar repartidores o amplificadores, conviene comprobar la señal disponible y el cableado que puede aprovecharse. La puesta en servicio debe incluir la verificación de los puntos que se van a utilizar.','#tdt','Instalación de antenas TDT'],
 'marchamalo': ['Marchamalo','¿Se han perdido cadenas después de cambiar de televisor?',
  'Conserva la lista de canales del equipo anterior si todavía funciona. Si el televisor nuevo encuentra cadenas pero no muestra imagen en algunas, indica cuáles son y el modelo del receptor; no confundas compatibilidad de emisión con falta de señal.',
  'Si ambos aparatos pierden los mismos grupos de canales, se puede valorar la instalación y la recepción antes de cambiar el equipo.','#canales-tdt','Comprobar los grupos de canales'],
 'villanueva-de-la-torre': ['Villanueva de la Torre','Una televisión nueva en otra planta de casa',
  'Si quieres llevar señal a una planta que no tiene toma, indica dónde está la antena, cuántas tomas funcionan hoy y si existe una canalización. La distancia que recorre el cable influye en la recepción y en cómo debe distribuirse.',
  'Pide que al finalizar se comprueben tanto la nueva toma como las anteriores. Añadir un punto no debería dejar sin margen de señal otro que ya funcionaba.','#reparacion','Consultar distribución y amplificación'],
 'quer': ['Quer','¿La instalación ha quedado sin señal tras una reforma?',
  'Si la televisión funcionaba antes de una obra, anota si se desplazó una toma, se desconectó la bajada de antena o se cambió la distribución de las habitaciones. Una foto de la toma exterior y otra del mensaje del televisor ayudan a preparar la visita.',
  'No hace falta abrir registros eléctricos ni subir al tejado. Se comprueba qué recorrido está disponible y qué parte de la instalación ha dejado de entregar señal.','#tdt','Revisión de la recepción TDT'],
 'chiloeches': ['Chiloeches','Parabólica que pierde señal solo en algunos canales',
  'Anota qué satélite y modelo de receptor utilizas, si los canales aparecen en la lista y cuáles presentan cortes. Si los síntomas empezaron después de mover la antena o cambiar el receptor, incluye ese dato.',
  'La orientación, el LNB y el cableado se revisan antes de atribuir la avería a una sola pieza. Si necesitas renovar la captación, indica desde dónde es accesible la instalación.','#parabolicas','Instalación y ajuste de parabólicas'],
 'yebes': ['Yebes','¿La avería está en tu vivienda o en la instalación compartida?',
  'Al consultar por televisión en Yebes, distingue la dirección del inmueble y, si corresponde, Valdeluz. Indica si el edificio tiene una antena colectiva y si la incidencia afecta a una sola entrada o a varios vecinos.',
  'Si el fallo coincide con una intervención previa en la cabecera, guarda el aviso y apunta qué canales seguían funcionando. Esto ayuda a delimitar el problema sin repetir ajustes al azar.','/comunidades/','Consultar la instalación comunitaria'],
 'casar-el': ['El Casar','¿La señal de tu vivienda va y viene?',
  'Si el aviso corresponde a El Coto, Las Colinas, Montecalderón u otra urbanización de El Casar, indica también el núcleo o urbanización en el contacto. Para una casa con antena propia importa saber dónde entra el cable y qué televisores reciben señal.',
  'Si se usa amplificador exterior, una interrupción en la alimentación puede afectar a todas las tomas. Anota si el fallo aparece después de un corte eléctrico, sin manipular fuentes, cuadros ni acceder a la cubierta.','#reparacion','Consultar la avería de señal'],
 'torrejon-del-rey': ['Torrejón del Rey','Añadir televisión a una vivienda con varios aparatos',
  'Antes de contratar una instalación, decide en qué estancias quieres recibir TDT y si alguna necesita también satélite. Si ya existe una red coaxial, facilita el número de tomas y una foto de las que están disponibles.',
  'El presupuesto puede distinguir la captación exterior de la distribución interior. Si una parte es aprovechable, conviene identificarla y comprobar el resultado con todos los puntos que necesitas.','#tdt','Consultar nueva instalación'],
 'yunquera-de-henares': ['Yunquera de Henares','¿El problema ocurre solo a ciertas horas?',
  'Si la recepción es correcta parte del día, apunta la franja en la que empieza a fallar, las cadenas y si se repite en más de un televisor. No resintonices repetidamente si la lista de canales sigue guardada.',
  'Una revisión puede comparar la recepción durante el fallo con la de un momento estable. Explicar ese patrón al técnico resulta más útil que solicitar directamente otra antena.','#canales-tdt','Identificar canales afectados'],
};

const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css='<link id="ac-guadalajara-style" rel="stylesheet" href="/assets/guadalajara-focus-v1.css">';
const link=(href,label)=>'<a href="'+escape(href)+'">'+escape(label)+'</a>';
const townLink=slug=>link('/guadalajara/'+slug+'/',localHelp[slug][0]);
const provinceBlock=()=>'<section class="ac-guadalajara" id="guadalajara-accesos"><div class="w"><h2>Atención directa en Guadalajara y el entorno del Henares</h2><p>Selecciona tu municipio para consultar reparaciones TDT, instalaciones individuales o antenas colectivas. Contacta con el técnico de la zona desde tu ficha.</p><div class="ac-gu-grid"><div><h3>Guadalajara y los municipios del eje del Henares</h3><div class="ac-gu-links">'+['guadalajara','azuqueca-de-henares','alovera','cabanillas-del-campo','marchamalo','villanueva-de-la-torre','quer','yunquera-de-henares'].map(townLink).join('')+'</div></div><div><h3>Otras localidades cercanas</h3><div class="ac-gu-links">'+['chiloeches','yebes','casar-el','torrejon-del-rey'].map(townLink).join('')+'</div></div></div><p class="ac-gu-actions">'+link('/guadalajara/guadalajara/#trabajo-antena-guadalajara','Ver la renovación de antena realizada en Guadalajara')+' '+link('/madrid/alcala-de-henares/#trabajo-central-alcala','Ver la reparación de antena colectiva en Alcalá de Henares')+'</p><p>'+link('#localidades','Ver todos los municipios de Guadalajara')+'</p></div></section>';
const homeBlock=()=>'<section class="ac-guadalajara ac-gu-home" id="acceso-guadalajara"><div class="w"><h2>Antenas en Guadalajara y localidades próximas</h2><p>Consulta nuestros servicios en el entorno del Henares y encuentra directamente el técnico que atiende tu municipio.</p><div class="ac-gu-links">'+['guadalajara','azuqueca-de-henares','alovera','cabanillas-del-campo','marchamalo','quer'].map(townLink).join('')+link('/guadalajara/','Todos los pueblos de Guadalajara')+'</div></div></section>';
const townBlock=slug=>{
 const [name,heading,p1,p2,href,label]=localHelp[slug];
 return '<section class="ac-guadalajara ac-gu-town" id="consulta-local-guadalajara"><div class="w"><p class="ac-gu-kicker">Ayuda para tu instalación en '+escape(name)+'</p><h2>'+escape(heading)+'</h2><p>'+escape(p1)+'</p><p>'+escape(p2)+'</p><div class="ac-gu-actions">'+link(href,label)+' '+link('#contacto','Consultar al técnico')+'</div><p class="ac-gu-back">'+link('/guadalajara/#guadalajara-accesos','Ver cobertura en Guadalajara y alrededores')+'</p></div></section>';
};
export function applyGuadalajara(root='public'){
 const changed=[];
 const add=(rel,block,marker,after=false)=>{
  const p=path.join(root,rel), html=fs.readFileSync(p,'utf8');
  assert(!html.includes('id="ac-guadalajara-style"'),rel+' ya procesada');
  const m=html.match(marker);assert(m,rel+' no tiene el bloque de referencia');
  const out=html.replace('</head>',css+'</head>').replace(m[0],after?m[0]+block:block+m[0]);
  assert.equal(out.replace(css,'').replace(block,''),html,'Se perdió contenido en '+rel);
  fs.writeFileSync(p,out);changed.push(rel);
 };
 // Conserva exactamente el orden y contenido del bloque Norte; el nuevo acceso queda después.
 add('index.html',homeBlock(),/<section class="section ac-north"[^>]*>[\s\S]*?<\/section>/,true);
 add('guadalajara/index.html',provinceBlock(),/<section\b[^>]*id="localidades"[^>]*>/);
 for(const slug of Object.keys(localHelp)){
  const file='guadalajara/'+slug+'/index.html';
  add(file,townBlock(slug),/<section\b[^>]*id="servicios"[^>]*>/);
 }
 updateDates(root,changed);
 console.log('REFUERZO GUADALAJARA OK: '+changed.length+' páginas, sin cambios en demás zonas.');
 return changed;
}
