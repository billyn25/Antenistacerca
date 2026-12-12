import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

export const WORKS = [
  {
    id: 'trabajo-central-alcala',
    community: true,
    key: 'madrid/alcala-de-henares',
    place: 'Alcalá de Henares',
    title: 'Cambio de central de antena colectiva',
    image: '/assets/trabajos/alcala-henares-central-colectiva.webp',
    alt: 'Central Televes AVANT 12 instalada en un armario de telecomunicaciones de una comunidad de vecinos de Alcalá de Henares',
    summary: 'Sustitución de la central TDT de una comunidad de vecinos por una Televes AVANT 12.',
    detail: 'La nueva central acondiciona la señal que se distribuye por la instalación colectiva. Si faltan canales en varios pisos, es útil saber si la incidencia se repite en otras viviendas antes de revisar la cabecera; si solo afecta a una toma, también hay que valorar el ramal interior.',
    related: '/comunidades/',
    relatedLabel: 'Servicio para comunidades de vecinos',
  },
  {
    id: 'trabajo-antena-guadalajara',
    key: 'guadalajara/guadalajara',
    place: 'Guadalajara',
    title: 'Renovación de antena y amplificación TDT',
    image: '/assets/trabajos/guadalajara-renovacion-antena.webp',
    alt: 'Antena exterior direccional instalada junto al alero de un edificio de Guadalajara',
    summary: 'Sustitución de la antena, el amplificador de mástil, el cable coaxial y la fuente de alimentación.',
    detail: 'La renovación abarcó la recepción exterior y los elementos que llevan y alimentan la señal. Cuando la recepción es intermitente, conviene revisar esas piezas conjuntamente en lugar de cambiar solo la antena: el amplificador, su alimentación o un cable deteriorado pueden provocar síntomas parecidos.',
    related: '#tdt',
    relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-ellipse-igorre',
    key: 'bizkaia/igorre',
    place: 'Igorre',
    title: 'Instalación de antena Televés Ellipse',
    image: '/assets/trabajos/igorre-antena-televes-ellipse.webp',
    width: 865,
    height: 1536,
    edited: '2026-12-04',
    alt: 'Antena Televés Ellipse montada sobre un mástil exterior en Igorre, Bizkaia',
    summary: 'Instalación de una antena TDT Televés Ellipse en un mástil exterior.',
    detail: 'La fotografía muestra la antena montada y el recorrido del cable junto al mástil. En una instalación de este tipo, la orientación depende del repetidor y de los obstáculos del entorno; conviene comprobar la calidad de recepción antes de dar por válida la instalación.',
    related: '#tdt',
    relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-zenit-laguardia',
    key: 'alava/laguardia',
    place: 'Laguardia',
    title: 'Instalación de dos antenas Zenit',
    image: '/assets/trabajos/laguardia-dos-antenas-zenit.webp',
    width: 865,
    height: 1536,
    edited: '2026-12-04',
    alt: 'Dos antenas Zenit de televisión orientadas en direcciones distintas sobre un mástil en Laguardia, Álava',
    summary: 'Instalación de dos antenas Zenit orientadas hacia repetidores diferentes.',
    detail: 'Las dos antenas apuntan en direcciones distintas para captar emisiones de repetidores diferentes. No todas las viviendas necesitan dos antenas: antes de añadir una segunda hay que comprobar qué señales están disponibles y cómo se van a distribuir.',
    related: '#tdt',
    relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-boss-zeberio',
    key: 'bizkaia/zeberio',
    place: 'Zeberio (Ceberio)',
    title: 'Instalación de antena Televés BOSS',
    image: '/assets/trabajos/zeberio-antena-televes-boss.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    alt: 'Antena TDT Televés BOSS montada en mástil exterior con arbolado alrededor, en Zeberio, Bizkaia',
    summary: 'Instalación de una antena Televés BOSS en un mástil exterior.',
    detail: 'La fotografía muestra la antena montada en una zona con arbolado. Cuando hay obstáculos entre la vivienda y el repetidor, conviene valorar la recepción en el punto de montaje; no siempre es un problema del amplificador o del cableado.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-rover-micro-hondarribia',
    key: 'gipuzkoa/hondarribia',
    place: 'Hondarribia',
    title: 'Antena Rover Micro orientada a Jaizkibel',
    image: '/assets/trabajos/hondarribia-antena-rover-micro.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    alt: 'Antena compacta Rover Micro montada sobre cubierta y orientada hacia Jaizkibel, Hondarribia, Gipuzkoa',
    summary: 'Instalación de antena compacta Rover Micro para recibir la TDT del repetidor de Jaizkibel.',
    detail: 'Una antena compacta puede ser útil cuando la recepción es favorable y hay espacio limitado. Su tamaño no garantiza la señal: la orientación y la calidad de cada múltiple deben comprobarse en el punto de captación y en las tomas de televisión.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-starlink-elgoibar',
    key: 'gipuzkoa/elgoibar',
    place: 'Elgoibar',
    title: 'Instalación de antena Starlink',
    image: '/assets/trabajos/elgoibar-instalacion-starlink.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    alt: 'Antena Starlink instalada en un mástil con soporte de pared en Elgoibar, Gipuzkoa',
    summary: 'Montaje de antena Starlink para conexión a internet por satélite.',
    detail: 'A diferencia de una parabólica de televisión, Starlink proporciona acceso a internet. El emplazamiento debe tener una vista despejada del cielo, un soporte firme y un recorrido de cable adecuado. La viabilidad y el rendimiento dependen del entorno y del servicio contratado.',
    related: '#contacto', relatedLabel: 'Consultar instalación de Starlink',
  },
  {
    id: 'trabajo-tdt-saldana',
    key: 'palencia/saldana',
    place: 'Saldaña',
    title: 'Reparación de antena TDT por humedad',
    image: '/assets/trabajos/saldana-tdt-amplificador-humedad.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Antena TDT, amplificador de mástil y cableado exterior instalados en Saldaña, Palencia',
    summary: 'La televisión no sintonizaba canales porque se había mojado el amplificador de mástil. Se instaló antena TDT, previo de mástil, fuente de alimentación y cableado nuevos.',
    detail: 'Si tras la lluvia desaparecen todos los canales, una nueva búsqueda no soluciona un amplificador dañado por humedad. Conviene comprobar la alimentación y la calidad de señal antes y después de la amplificación, además de los conectores y el estado del coaxial. No manipules el equipo exterior ni subas al tejado.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-antena-carranza',
    key: 'bizkaia/karrantza',
    place: 'Carranza (Karrantza)',
    title: 'Instalación de antena TDT',
    image: '/assets/trabajos/karrantza-instalacion-antena-tdt.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    alt: 'Antena terrestre instalada sobre mástil y torreta en un tejado del valle de Carranza, Bizkaia',
    summary: 'Instalación de una antena TDT en una vivienda de Carranza, con montaje sobre el mástil de la cubierta.',
    detail: 'En un valle con laderas y viviendas dispersas, la recepción puede variar entre casas próximas. Antes de decidir la orientación o la altura de la antena, es importante medir la señal en el emplazamiento y revisar la estabilidad de los soportes y el cableado exterior.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-central-torrejon',
    key: 'madrid/torrejon-de-ardoz',
    place: 'Torrejón de Ardoz',
    title: 'Instalación de central programable Rover Polar',
    image: '/assets/trabajos/torrejon-ardoz-central-rover-polar.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    community: true,
    alt: 'Central programable Rover Polar conectada a la red de antena colectiva en Torrejón de Ardoz',
    summary: 'Instalación de una central programable Rover Polar en una comunidad de vecinos. Más de 40 vecinos recuperaron una recepción de televisión de calidad.',
    detail: 'Cuando una incidencia afecta a numerosas viviendas, revisar la cabecera colectiva permite distinguir un fallo de distribución común de las averías individuales. La central programable permite ajustar los canales que se distribuyen al edificio.',
    related: '/comunidades/', relatedLabel: 'Instalación y reparación de antenas colectivas',
  },
  {
    id: 'trabajo-central-urduliz',
    key: 'bizkaia/urduliz',
    place: 'Urduliz',
    title: 'Instalación de central programable Rover Polar',
    image: '/assets/trabajos/urduliz-central-rover-polar.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    community: true,
    alt: 'Central programable Rover Polar conectada a la red de antena colectiva en Urduliz',
    summary: 'Instalación de una central programable Rover Polar para la antena colectiva de una comunidad de vecinos.',
    detail: 'En una comunidad, una cabecera programable permite acondicionar las señales antes de distribuirlas a las viviendas. Si aparecen pixelaciones en varias plantas, conviene comprobar la recepción, la cabecera y la distribución antes de intervenir en las tomas individuales.',
    related: '/comunidades/', relatedLabel: 'Instalación y reparación de antenas colectivas',
  },
  {
    id: 'trabajo-dos-antenas-amurrio',
    key: 'alava/amurrio',
    place: 'Amurrio',
    title: 'Instalación de dos antenas TDT',
    image: '/assets/trabajos/amurrio-dos-antenas-tdt.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Dos antenas terrestres a distinta altura en un mástil sobre una cubierta de teja de Amurrio, Álava',
    summary: 'Montaje de dos antenas de televisión terrestre, situadas a distinta altura en un mismo mástil en Amurrio.',
    detail: 'En viviendas del valle de Ayala, la recepción puede variar según la ubicación y el relieve. Una instalación con dos antenas requiere comprobar qué señales recibe cada una y cómo llegan a las tomas; añadir una segunda antena no siempre mejora la recepción.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-renovacion-tdt-markina',
    key: 'bizkaia/markina-xemein',
    place: 'Markina-Xemein',
    title: 'Renovación de antena TDT y amplificación',
    image: '/assets/trabajos/markina-xemein-renovacion-tdt.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Antena TDT y previo de mástil con cableado exterior en una vivienda de Markina-Xemein, Bizkaia',
    summary: 'Sustitución de la antena TDT, el cable coaxial, el previo de mástil y la fuente de alimentación en Markina-Xemein.',
    detail: 'Una instalación en un entorno de montaña y arbolado puede necesitar un ajuste cuidadoso de la recepción. Si la señal es débil o irregular, conviene valorar la antena, la pérdida del coaxial y el funcionamiento de la alimentación y el previo, no solo la potencia de amplificación.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-central-torrelavega',
    key: 'cantabria/torrelavega',
    place: 'Torrelavega',
    title: 'Instalación y ajuste de central programable Rover Polar',
    image: '/assets/trabajos/torrelavega-central-rover-polar.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Central programable Satélite Rover Polar y medidor de campo mostrando el espectro TDT en Torrelavega, Cantabria',
    summary: 'Instalación y ajuste de una central programable Satélite Rover Polar en Torrelavega. La fotografía muestra la comprobación del espectro de televisión con medidor de campo.',
    detail: 'La potencia por sí sola no garantiza una buena recepción: también hay que valorar la calidad de modulación (MER) y los errores de señal. Una central programable permite acondicionar los canales antes de distribuirlos, evitando amplificar indiscriminadamente toda la banda.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-antenas-eneriz',
    key: 'navarra/eneriz',
    place: 'Enériz',
    title: 'Instalación de antenas Televes Zenit y central AVANT 12',
    image: '/assets/trabajos/eneriz-antenas-zenit-avant12.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Antena Televes Zenit instalada en el tejado de un chalet de Enériz, Navarra',
    summary: 'Instalación de antenas Televes Zenit y sustitución de la central por una AVANT 12 en un chalet de Enériz con numerosas tomas de televisión.',
    detail: 'En una vivienda con muchas tomas, cada ramal y repartidor introduce pérdidas distintas. La central programable permite ajustar los canales antes de distribuir la señal; conviene comprobar también las tomas más alejadas para evitar zonas de recepción deficiente o exceso de nivel.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-antena-ribadesella',
    key: 'asturias/ribadesella',
    place: 'Ribadesella',
    title: 'Instalación de antena Zenit y previo Televes con filtro 5G',
    image: '/assets/trabajos/ribadesella-zenit-previo-5g.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Antena Televes Zenit sobre mástil con amplificador exterior en Ribadesella, Asturias',
    summary: 'Instalación de una antena Zenit con previo de mástil Televes con filtro 5G en Ribadesella.',
    detail: 'Si la televisión se pixela, el problema puede estar en la recepción, en la amplificación o en interferencias de la telefonía móvil. Un previo con filtro 5G ayuda a limitar señales ajenas a la TDT, pero es necesario medir la instalación para identificar la causa y elegir la amplificación adecuada.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-ellipse-valle-de-mena',
    key: 'burgos/valle-de-mena',
    place: 'Valle de Mena',
    title: 'Instalación de antena Televes Ellipse con dipolo activo',
    image: '/assets/trabajos/valle-de-mena-ellipse-activa.webp',
    width: 864, height: 1536, edited: '2026-12-04',
    alt: 'Antena Televes Ellipse con dipolo activo montada sobre mástil en Valle de Mena, Burgos',
    summary: 'Instalación de antena TDT Televes Ellipse con dipolo activo y fuente de alimentación Televes en Valle de Mena.',
    detail: 'En una antena activa, la fuente alimenta el dipolo a través del cable coaxial. Si desaparecen canales de forma repentina, conviene revisar la alimentación y los conectores antes de sustituir la antena. En zonas con relieve, elegir la orientación según las mediciones de recepción es igualmente importante.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-previo-mojado-carranza',
    key: 'bizkaia/karrantza',
    place: 'Carranza (Karrantza)',
    title: 'Diagnóstico de avería TDT por humedad en el previo de mástil',
    image: '/assets/trabajos/karrantza-previo-mojado.webp',
    width: 865, height: 1536, edited: '2026-12-04',
    alt: 'Previo de mástil Televes abierto con gotas de agua y humedad en Carranza, Bizkaia',
    summary: 'En una instalación de televisión de Carranza se detectó humedad en el amplificador de mástil, origen principal de los problemas de recepción de este caso.',
    detail: 'Si varias televisiones pierden canales a la vez, sobre todo después de llover, el previo de mástil es uno de los primeros elementos que conviene comprobar. El agua puede deteriorar los contactos e interrumpir la alimentación o la amplificación. Antes de resintonizar o cambiar la antena, es recomendable que un técnico revise el equipo exterior, el estado de los conectores y el sellado de la instalación. No subas al tejado ni manipules el equipo mojado.',
    related: '#tdt', relatedLabel: 'Diagnóstico y reparación de antenas TDT',
  },
  {
    id: 'trabajo-ellipse-ruilobuca',
    key: 'cantabria/ruiloba',
    place: 'Ruilobuca (Ruiloba)',
    title: 'Instalación de una nueva antena Televes Ellipse',
    image: '/assets/trabajos/ruilobuca-ellipse-televes.webp',
    width: 864, height: 1536, edited: '2026-12-06',
    alt: 'Nueva antena Televes Ellipse instalada sobre mástil en Ruilobuca, Ruiloba, Cantabria',
    summary: 'Instalación de una nueva antena de televisión TDT Televes Ellipse en Ruilobuca, localidad del municipio de Ruiloba.',
    detail: 'En viviendas próximas a zonas arboladas, la ubicación de la antena y las condiciones del entorno pueden influir en la recepción. Conviene comprobar la calidad de señal desde el punto de montaje antes de elegir la orientación y evitar amplificar innecesariamente una señal que ya llega correctamente.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
  {
    id: 'trabajo-central-rover-nieva',
    key: 'segovia/santa-maria-la-real-de-nieva',
    place: 'Santa María la Real de Nieva',
    title: 'Sustitución de central programable Rover Polar SAT',
    image: '/assets/trabajos/santa-maria-la-real-de-nieva-central-rover-polar-sat.webp',
    width: 865, height: 1536, edited: '2026-12-09',
    alt: 'Central programable Satélite Rover Polar SAT instalada en una residencia de mayores de Santa María la Real de Nieva, Segovia',
    summary: 'Sustitución de la central programable por una Rover Polar SAT en una residencia de mayores de Santa María la Real de Nieva, a raíz de un problema eléctrico.',
    detail: 'En una instalación de televisión compartida por numerosas habitaciones, una incidencia eléctrica puede afectar a la cabecera y dejar varias tomas con problemas de recepción. Conviene comprobar la alimentación de la central y medir la señal antes de decidir si hay que reprogramarla o sustituirla. Resintonizar los televisores no resuelve una avería eléctrica de la cabecera.',
    related: '#tdt', relatedLabel: 'Diagnóstico y reparación de instalaciones de televisión',
  },
  {
    id: 'trabajo-tdt-olatz-mutriku',
    key: 'gipuzkoa/mutriku',
    place: 'Olatz (Mutriku)',
    title: 'TDT de España y Francia con Televés Ellipse y AVANT 12',
    image: '/assets/trabajos/mutriku-olatz-tdt-ellipse.webp',
    width: 864, height: 1536, edited: '2026-12-12',
    alt: 'Antena Televés Ellipse instalada bajo el alero de un caserío de Olatz, Mutriku',
    summary: 'Instalación del 12 de diciembre de 2026 en un caserío del barrio de Olatz para recibir la TDT de España y Francia, con una antena Televés Ellipse y una central programable AVANT 12.',
    detail: 'En este punto llegaban señales reflejadas. Con la instalación mejoró el MER, una medida de la calidad de la señal digital. El sistema BOSS de la Ellipse regula automáticamente la ganancia para mantener un nivel de salida más estable, y su filtro ayuda a rechazar señales móviles 4G y 5G fuera de la banda de TDT. La AVANT 12 permite seleccionar y equilibrar los canales recibidos antes de repartirlos por la vivienda. Que aquí se recibiera TDT francesa no garantiza esa recepción en otros caseríos: conviene medir en cada emplazamiento.',
    related: '#tdt', relatedLabel: 'Instalación y reparación de antenas TDT',
  },
];
export const RADIUS_KM = 20;
export const EDITED = '2026-12-03';
const DOMAIN = 'https://antenistacerca.es';
const STYLE = '<link id="ac-works-style" rel="stylesheet" href="/assets/trabajos-reales-v12.css"><script defer src="/assets/trabajos-lightbox-v1.js"></script>';
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const routeOf = t => t.provinciaSlug + '/' + t.slug;
export function distance(a,b) {
  const r = Math.PI/180;
  const dLat = (a.latitude-b.latitude)*r, dLon=(a.longitude-b.longitude)*r;
  const h=Math.sin(dLat/2)**2+Math.cos(a.latitude*r)*Math.cos(b.latitude*r)*Math.sin(dLon/2)**2;
  return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)));
}
export function matches(town,coords) {
  const key=routeOf(town), location=coords[key];
  if(!location)return [];
  return WORKS.map(work=>({work,km:distance(location,coords[work.key]),local:key===work.key}))
    .filter(item=>item.local||item.km<=RADIUS_KM)
    .sort((a,b)=>Number(b.local)-Number(a.local)||a.km-b.km);
}
function card({work,km,local}, context, town) {
  const heading = work.title+' en '+work.place;
  const label = local ? 'Trabajo realizado en '+work.place :
    context==='near' ? 'Trabajo en '+work.place+' · a unos '+Math.max(1,Math.round(km))+' km de '+town.localidad : 'Trabajo real · '+work.place;
  return '<article class="ac-work-card" id="'+work.id+'">'+
   '<a class="ac-work-photo" aria-haspopup="dialog" href="'+work.image+'" aria-label="Ver fotografía completa: '+esc(heading)+'"><img src="'+work.image+'" width="'+(work.width||864)+'" height="'+(work.height||1536)+'" loading="lazy" decoding="async" alt="'+esc(work.alt)+'"></a>'+
   '<div class="ac-work-info"><span class="ac-work-tag">'+esc(label)+'</span><h3>'+esc(heading)+'</h3><p>'+esc(work.summary)+'</p>'+
   (local||context==='community'?'<p>'+esc(work.detail)+'</p>':'')+
   (local?'<a class="ac-work-link" href="'+work.related+'">'+esc(work.relatedLabel)+' <span aria-hidden="true">→</span></a>':
   '<a class="ac-work-link" href="/'+work.key+'/#'+work.id+'">Ver trabajo en '+esc(work.place)+' <span aria-hidden="true">→</span></a>')+
   '</div></article>';
}
export function section(items,context,town) {
  if(!items.length)return '';
  const hasLocal=items.some(x=>x.local);
  const title=context==='home'?'Trabajos reales de Antenista Cerca':
    context==='community'?'Trabajos reales en antenas colectivas':
    context==='province'?'Trabajos realizados en la provincia':
    hasLocal?'Trabajos realizados en '+town.localidad+(items.length>1?' y alrededores':''):'Trabajos reales cerca de '+town.localidad;
  const intro=context==='home'?'Intervenciones de nuestros técnicos en distintas localidades, con fotografías de las antenas y equipos instalados.':
    context==='community'?'Instalaciones y renovaciones de cabecera en comunidades de vecinos de Madrid y Bizkaia, con equipos y fotografías de los trabajos realizados.':
    context==='province'?'Fotografías de intervenciones realizadas en localidades de esta provincia.':
    hasLocal?'Fotografías de intervenciones realizadas, con el municipio indicado en cada caso.':'Intervenciones en localidades próximas, con la ubicación real de cada trabajo.';
  return '<section class="ac-works'+(context==='home'?' ac-works-home ac-works-count-'+items.length:'')+'" id="trabajos-reales"><div class="wrap"><h2>'+esc(title)+'</h2><p class="ac-works-intro">'+esc(intro)+'</p><div class="ac-works-grid'+(items.length===1?' ac-works-single':'')+'">'+items.map(x=>card(x,context,town)).join('')+'</div>'+
    (context==='near'&&items.some(x=>!x.local)?'<p class="ac-work-distance">Distancias aproximadas en línea recta entre los puntos de referencia municipales.</p>':'')+
    '</div></section>';
}
export function insertWorks(html, block, context) {
  assert(!html.includes('id="trabajos-reales"'),'Sección de trabajos duplicada');
  assert(html.includes('</head>'));
  // La portada y las fichas municipales ganan visibilidad inmediatamente después del hero.
  // La página de comunidades mantiene sus accesos y sitúa el caso antes de las guías.
  if(context==='community'){
    assert(html.includes('<section class="ac-community-section" id="guias">'));
    return html.replace('</head>',STYLE+'</head>').replace('<section class="ac-community-section" id="guias">',block+'<section class="ac-community-section" id="guias">');
  }
  const hero=html.match(/<section class="hero[^"]*"[\s\S]*?<\/section>/);
  if(hero)return html.replace('</head>',STYLE+'</head>').replace(hero[0],hero[0]+block);
  assert.equal(context,'province');
  const intro=html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>(?:\s*<p class="lead"[^>]*>[\s\S]*?<\/p>)?/);
  assert(intro,'Provincia sin título principal');
  return html.replace('</head>',STYLE+'</head>').replace(intro[0],intro[0]+block);
}
export function updateDates(root,changed,edited=EDITED) {
 const dir=path.join(root,'sitemaps');
 const files=[path.join(root,'sitemap.xml'),...(fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>f.endsWith('.xml')).map(f=>path.join(dir,f)):[])];
 const dates=new Set(changed.map(p=>DOMAIN+'/'+(p==='index.html'?'':p.replace(/index\.html$/,''))));
 for(const file of files)if(fs.existsSync(file)){
   let xml=fs.readFileSync(file,'utf8');const out=xml.replace(/(<url>\s*<loc>)([^<]+)(<\/loc>)(?:\s*<lastmod>([^<]*)<\/lastmod>)?/g,(all,a,url,b,old)=>{
     if(!dates.has(url)||old&&old>=edited)return all;
     return a+url+b+'<lastmod>'+edited+'</lastmod>';
   });
   if(out!==xml)fs.writeFileSync(file,out);
 }
}
export function applyRealWorks(root='public'){
  const towns=JSON.parse(fs.readFileSync('src/localidades.json','utf8'));
  const coords=JSON.parse(fs.readFileSync('content/municipal-coordinates.json','utf8')).municipalities;
  for(const w of WORKS) {
    assert(coords[w.key]&&towns.some(t=>routeOf(t)===w.key),'Municipio original inexistente: '+w.key);
    assert(fs.statSync(path.join(root,w.image.slice(1))).size>0,'Fotografía no publicada: '+w.image);
  }
  const changed=[]; const dates=new Map();
  const add=(file,items,context,town)=>{
    const full=path.join(root,file);const block=section(items,context,town);
    const h=fs.readFileSync(full,'utf8');const out=insertWorks(h,block,context);
    assert.equal(out.replace(STYLE,'').replace(block,''),h,'Se modificó contenido existente');
    fs.writeFileSync(full,out);changed.push(file);
    dates.set(file,items.map(x=>x.work.edited||EDITED).sort().at(-1));
  };
  const all=WORKS.map(work=>({work,local:false}));
  add('index.html',[...all].sort((a,b)=>(b.work.edited||EDITED).localeCompare(a.work.edited||EDITED)),'home');
  add('comunidades/index.html',all.filter(x=>x.work.community),'community');
  const provinces=[...new Set(WORKS.map(w=>w.key.split('/')[0]))];
  for(const province of provinces)add(province+'/index.html',all.filter(x=>x.work.key.startsWith(province+'/')),'province');
  for(const town of towns){
    const items=matches(town,coords);
    if(items.length)add(routeOf(town)+'/index.html',items,'near',town);
  }
  for(const date of new Set(dates.values()))updateDates(root,changed.filter(file=>dates.get(file)===date),date);
  console.log('TRABAJOS REALES OK: '+changed.length+' páginas, '+(changed.length-2-provinces.length)+' municipios; imágenes auténticas en los lugares correctos.');
  return changed;
}
