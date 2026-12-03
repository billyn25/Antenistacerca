// Frecuencias de la guía: Real Decreto 250/2025, anexo II (https://www.boe.es/eli/es/rd/2025/03/25/250/con).
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {updateDates} from './real-works.mjs';

const CSS='<link id="ac-partner-nav-style" rel="stylesheet" href="/assets/partner-navigation-v1.css">';
const north={name:'Norte y Castilla y León',phone:'641 589 394',num:'34641589394',area:'/#provincias-norte',areaLabel:'Ver provincias del Norte'};
const central={name:'Madrid, Guadalajara y Toledo',phone:'614 78 99 45',num:'34614789945',area:'/madrid/',areaLabel:'Ver municipios de Madrid'};
const regionCard=r=>'<article class="ac-partner-card"><h3>'+r.name+'</h3><div class="ac-partner-buttons"><a class="ac-partner-call" href="tel:+'+r.num+'">Llamar '+r.phone+'</a><a class="ac-partner-wa" href="https://wa.me/'+r.num+'">WhatsApp</a></div><p><a href="'+r.area+'">'+r.areaLabel+'</a>'+(r===central?' · <a href="/guadalajara/">Guadalajara</a> · <a href="/toledo/">Toledo</a>':'')+'</p></article>';
const home='<section class="ac-partner-zones" id="contactos-zonas-inicio"><div class="w"><h2>Contacta con el técnico de tu zona</h2><p>El mismo equipo, dos zonas de atención. Elige dónde necesitas la instalación o reparación.</p><div class="ac-partner-grid">'+regionCard(north)+regionCard(central)+'</div><p class="ac-partner-note">Preferimos WhatsApp: indica tu localidad y qué necesitas para poder atenderte lo antes posible.</p></div></section>';
const links=[['#servicios','Servicios'],['#problemas-frecuentes','Averías de señal'],['#tdt','TDT'],['#canales-tdt','Canales y frecuencias'],['#parabolicas','Satélite'],['#porteros','Porteros y videoporteros'],['/comunidades/','Comunidades'],['#contacto','Contacto'],['#zona','Pueblos cercanos']];
function townIndex(html,route){
 const items=links.filter(([url])=>!url.startsWith('#')||html.includes('id="'+url.slice(1)+'"'));
 if(!items.some(([u])=>u==='#servicios')||!items.some(([u])=>u==='#tdt'))return '';
 if(html.includes('id="trabajos-reales"'))items.splice(1,0,['#trabajos-reales','Trabajos reales']);
 if(/^\/(?:guadalajara|madrid)\//.test(route)&&['/guadalajara/azuqueca-de-henares/','/guadalajara/guadalajara/','/guadalajara/alovera/','/guadalajara/cabanillas-del-campo/','/madrid/alcala-de-henares/','/madrid/meco/'].includes(route))items.splice(4,0,['/guadalajara/#tdt-madrid-guadalajara','CMM y Telemadrid']);
 return '<nav class="ac-partner-index wrap" id="indice-averias" aria-label="Acceso rápido a las secciones de esta localidad"><strong>Encuentra lo que necesitas</strong><div>'+items.map(([href,label])=>'<a href="'+href+'">'+label+'</a>').join('')+'</div></nav>';
}
const borderGuide='<section class="ac-partner-guide" id="tdt-madrid-guadalajara"><div class="w"><h2>Ver Castilla-La Mancha Media y Telemadrid en el Corredor del Henares</h2><p>En localidades próximas a las dos comunidades pueden llegar señales de distintos centros emisores. Los canales estatales y autonómicos no tienen por qué recibirse por las mismas frecuencias en todas las viviendas. Una antena orientada a una zona puede no recibir con calidad suficiente la autonómica de la otra.</p><div class="ac-partner-frequencies"><article><h3>Área Guadalajara</h3><p><strong>UHF 28 · 530 MHz</strong> — múltiple autonómico (Castilla-La Mancha Media).</p><p><strong>UHF 29 · 538 MHz</strong> — RGE1, televisión pública estatal (no Telemadrid).</p></article><article><h3>Área Madrid</h3><p><strong>UHF 38 · 610 MHz</strong> — múltiple autonómico (Telemadrid y laOtra).</p><p><strong>UHF 33 · 570 MHz</strong> — RGE1, televisión pública estatal.</p></article></div><h3>¿Por qué se ve una autonómica y no la otra?</h3><p>Los UHF 28 y 29 son canales adyacentes, con 8 MHz de separación entre centros. No se solapan por definición. Una señal mucho más fuerte que otra, una cabecera con filtrado insuficiente o un amplificador saturado pueden perjudicar la recepción. Antes de resintonizar una comunidad, conviene comprobar qué señales llegan realmente y qué canales entrega su cabecera.</p><h3>Cómo lo estudiamos en Antenista Cerca</h3><p>Medimos nivel, calidad y errores de los múltiples en la captación y las tomas. Según el resultado, valoramos orientación, separación de entradas, filtrado selectivo, ajuste de amplificación o programación de la central. Si la recepción terrestre de una de las autonómicas no es viable, podemos estudiar su acceso oficial por internet con un equipo compatible.</p><p>Indica al técnico tu municipio, qué canales ves, cuáles faltan y si ocurre en otras viviendas. No subas a la cubierta ni manipules componentes comunitarios. Las frecuencias son las planificadas para ambas áreas; no garantizan cobertura a una dirección concreta.</p><div class="ac-partner-buttons"><a class="ac-partner-call" href="tel:+34614789945">Consultar al técnico 614 78 99 45</a><a class="ac-partner-wa" href="https://wa.me/34614789945">Consultar por WhatsApp</a></div></div></section>';

const heroOriginal='/assets/hero-antenista-panorama.webp';
export const heroNeutral='/assets/hero-antenista-panorama-neutral.webp';
function addCss(html){return html.includes(CSS)?html:html.replace('</head>',CSS+'</head>');}
export function enhanceHome(html,replaceHero=true){
 const hero=html.match(/<section class="hero[^"]*"[\s\S]*?<\/section>/)?.[0];assert(hero);
 // Keep both original CTA links and all text; add the two explicit regional contacts immediately below the hero.
 const updated=replaceHero?hero.replaceAll(heroOriginal,heroNeutral):hero;
 assert(updated!==hero||!replaceHero,'No se encontró la imagen de portada');
 return addCss(html.replace(hero,updated+home));
}
export function enhanceTown(html,route,replaceHero=true){
 const index=townIndex(html,route);if(!index)return html;
 const nav=html.match(/<nav class="ac-pro-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
 const service=html.match(/<section\b[^>]*id="servicios"[^>]*>/)?.[0];assert(nav||service,route+' no tiene sección de servicios');
 let out=nav?html.replace(nav,nav+index):html.replace(service,index+service);
 if(replaceHero && /^\/(?:madrid|guadalajara|toledo)\//.test(route)){
  const hero=out.match(/<section class="hero[^"]*"[\s\S]*?<\/section>/)?.[0];
  if(hero&&hero.includes(heroOriginal))out=out.replace(hero,hero.replaceAll(heroOriginal,heroNeutral));
 }
 return addCss(out);
}
export function applyPartnerNavigation(root='public',replaceHero=true){
 if(replaceHero)assert(fs.existsSync(path.join(root,heroNeutral.slice(1))),'Falta el hero neutro');
 const homepage=path.join(root,'index.html');const oldHome=fs.readFileSync(homepage,'utf8');const newer=enhanceHome(oldHome,replaceHero);
 assert.equal(newer.replace(CSS,'').replace(home,'').replaceAll(heroNeutral,heroOriginal),oldHome,'Portada anterior alterada');
 fs.writeFileSync(homepage,newer);
 const gu=path.join(root,'guadalajara','index.html');const old=fs.readFileSync(gu,'utf8');
 const marker=old.match(/<section\b[^>]*id="frecuencias-provincia"[^>]*>/)?.[0];assert(marker);
 fs.writeFileSync(gu,addCss(old.replace(marker,borderGuide+marker)));
 let count=0,center=0;
 for(const province of fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory())){
  const d=path.join(root,province.name);
  for(const t of fs.readdirSync(d,{withFileTypes:true}).filter(x=>x.isDirectory())){
   const f=path.join(d,t.name,'index.html');if(!fs.existsSync(f))continue;
   const route='/'+province.name+'/'+t.name+'/';
   const old=fs.readFileSync(f,'utf8');if(!old.includes('id="servicios"')||!old.includes('id="tdt"'))continue;
   const after=enhanceTown(old,route,replaceHero);if(after===old)continue;
   const restored=after.replace(CSS,'').replace(townIndex(old,route),'').replaceAll(heroNeutral,heroOriginal);
   assert.equal(restored,old,'Contenido anterior alterado: '+route);
   fs.writeFileSync(f,after);count++;if(after.includes(heroNeutral))center++;
  }
 }
 updateDates(root,['index.html','guadalajara/index.html']);
 console.log('NAVEGACIÓN SOCIOS OK: '+count+' fichas con índice; '+center+' heros centrales neutros, Norte original conservado.');
 return {count,center};
}
