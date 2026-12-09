import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {RF} from '../professional-content.mjs';
import {updateDates} from './real-works.mjs';
import {guideRoute,guideDate,guideTitle,guideDescription,localCases,symptoms} from '../content/henares-guide.mjs';
export {guideRoute,guideDate,localCases};
const domain='https://antenistacerca.es', url=domain+guideRoute;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(route,label)=>'<a href="'+e(route)+'">'+e(label)+'</a>';
const section=(id,title,body)=>'<section class="ac-community-section" id="'+id+'"><div class="wrap"><h2>'+e(title)+'</h2>'+body+'</div></section>';
const card=(title,body)=>'<article class="ac-community-card"><h3>'+e(title)+'</h3><p>'+e(body)+'</p></article>';
const localName=key=>({'casar-el':'El Casar','azuqueca-de-henares':'Azuqueca de Henares','alovera':'Alovera','guadalajara':'Guadalajara','cabanillas-del-campo':'Cabanillas del Campo','marchamalo':'Marchamalo','villanueva-de-la-torre':'Villanueva de la Torre','quer':'Quer','chiloeches':'Chiloeches','yebes':'Yebes','torrejon-del-rey':'Torrejón del Rey','yunquera-de-henares':'Yunquera de Henares','alcala-de-henares':'Alcalá de Henares','meco':'Meco'})[key.split('/')[1]];
const casesFor=area=>localCases.filter(([route])=>RF.municipalities[route].area===area).map(([route])=>link('/'+route+'/',localName(route))).join(' · ');
const reference=area=>{
 const {channels}=RF.areas[area], mhz=ch=>474+8*(ch-21);
 return '<article class="ac-community-card"><h3>Área '+e(RF.areas[area].name)+'</h3><p><strong>UHF '+channels.MAUT+' · '+mhz(channels.MAUT)+' MHz</strong> — múltiple autonómico de '+(area==='madrid'?'Madrid (Telemadrid y laOtra)':'Castilla-La Mancha (CMM)')+'.</p><p><strong>UHF '+channels.RGE1+' · '+mhz(channels.RGE1)+' MHz</strong> — La 1 HD, La 2 HD, 24h, Clan y Teledeporte.</p><p>'+casesFor(area)+'</p></article>';
};
const main='<main class="ac-community-page"><section class="ac-community-hero"><div class="wrap"><a class="ac-community-back" href="/#guias-tdt">Inicio · Guías de televisión</a><span class="ac-community-eyebrow">Guía práctica · Madrid y Guadalajara · 9 de diciembre de 2026</span><h1>'+e(guideTitle)+'</h1><p>¿Antes veías la autonómica y ahora no? ¿Recibes una en casa y otra en la vivienda del pueblo? Empieza por distinguir si la falta de señal está en el televisor, la toma, la antena o la instalación de la comunidad.</p><div class="ac-community-actions"><a class="ac-community-cta" href="#sintomas">Identificar mi problema</a><a class="ac-community-secondary" href="#frecuencias">Ver frecuencias por área</a></div></div></section><div class="wrap ac-community-nav"><a href="#sintomas">Qué te ocurre</a><a href="#frecuencias">Canales y frecuencias</a><a href="#comunidades">Antena colectiva</a><a href="#satelite">TDT por satélite</a><a href="#contacto">Consultar al técnico</a></div>'+
 section('sintomas','¿Qué sucede en tu televisor?', '<div class="ac-community-grid">'+symptoms.map(([a,b])=>card(a,b)).join('')+'</div>')+
 section('frecuencias','Azuqueca y Alovera: dos áreas de TDT distintas','<p>Azuqueca está en el área de planificación estatal Madrid y Alovera en Guadalajara. La proximidad geográfica no implica que se reciban los mismos múltiples. Las siguientes frecuencias son referencias planificadas; el centro emisor real y la cobertura en cada inmueble se confirman mediante medición.</p><div class="ac-community-grid">'+reference('guadalajara')+reference('madrid')+'</div><p><strong>¿Se solapan el 28 y el 29?</strong> No por definición: los centros se separan 8 MHz. Sin embargo, una señal muy fuerte respecto a otra, un amplificador saturado o un filtrado inadecuado pueden dificultar una recepción estable. El UHF 29 en Guadalajara es RGE1 de RTVE, no Telemadrid.</p><p>'+link('/guadalajara/#frecuencias-provincia','Consultar todos los grupos del área Guadalajara y Madrid')+'.</p>')+
 section('comunidades','¿Hay que cambiar la antena de toda la comunidad?','<div class="ac-community-grid">'+card('Primero situar el fallo','El técnico compara la calidad en la entrada de la cabecera, en su salida y en las tomas afectadas. Una central programable puede entregar los canales estatales y dejar fuera un grupo autonómico si no se recibe o no está configurado adecuadamente.')+card('Una solución para cada instalación','Según la medición se puede estudiar la orientación, el filtrado selectivo, las entradas independientes o el ajuste de la central. No siempre se necesita otra antena. No subas al tejado ni manipules la cabecera comunitaria.')+'</div><p>Consulta estos trabajos reales de '+link('/madrid/alcala-de-henares/#trabajo-central-alcala','central en Alcalá de Henares')+' y '+link('/guadalajara/guadalajara/#trabajo-antena-guadalajara','renovación de antena y previo en Guadalajara')+'.</p><p>'+link('/comunidades/','Servicios y guías para comunidades')+'.</p>')+
 section('satelite','¿Y si no llega bien la TDT por antena terrestre?','<p>Cuando la recepción terrestre no es viable, el satélite puede ofrecer una alternativa. No confundas las dos plataformas ni presupongas que una parabólica permite ver todas las autonómicas de España.</p><div class="ac-community-grid">'+card('SAT-TDT por Hispasat (30° Oeste)','Pensado como cobertura complementaria para zonas de sombra terrestre. Requiere comprobar las condiciones de acceso, una parabólica orientada a Hispasat y un receptor SAT-TDT HD compatible y activado por el procedimiento autorizado. Ofrece canales estatales y los autonómicos de la comunidad adheridos al proyecto; no incluye televisiones locales.')+card('ASTRA TV (19,2° Este)','Alternativa comercial con canales nacionales, autonómicos e internacionales y algunos contenidos UHD. Se necesita una parabólica individual o colectiva compatible, un receptor ASTRA TV o módulo CAM compatible y activar el servicio. Su oferta incluye CMM y Telemadrid, pero el acceso autonómico depende de la comunidad autónoma correspondiente al cliente. No garantiza tener las dos en un mismo equipo.')+card('Si ya tienes una parabólica','Indica si está orientada a Astra o Hispasat, qué receptor tienes y si la toma de antena es individual o colectiva. El instalador puede valorar si se aprovechan el soporte, el cableado y la distribución; una antena orientada a un satélite no recibe automáticamente el otro.')+card('Ver las dos cadenas autonómicas','Si tu objetivo es seguir CMM y Telemadrid aunque vivas fuera de una de las comunidades, primero valoramos captación terrestre; para la que no puedas recibir, el acceso oficial por internet puede ser una opción cuando tu conexión y las condiciones de emisión lo permitan.')+'</div><p>La elección depende de la cobertura, los equipos, el coste de instalación y las condiciones vigentes del servicio. No se promete una activación SAT-TDT sin comprobar sus requisitos. '+link('/#soluciones-canales','Consultar soluciones para los canales que te faltan')+'.</p>')+
 section('contacto','Prepara el aviso al técnico','<p>Indica el municipio, si tienes antena propia o comunitaria, qué cadena falta, si aparece en la lista y si afecta a otras tomas o vecinos. Con esa información podemos orientar la revisión.</p><div class="ac-community-actions"><a class="ac-community-cta" href="https://wa.me/34614789945?text=Hola%2C%20necesito%20revisar%20la%20recepci%C3%B3n%20de%20CMM%20o%20Telemadrid.">Consultar por WhatsApp</a><a class="ac-community-secondary" href="tel:+34614789945">Llamar al 614 78 99 45</a></div><p>'+link('/guadalajara/','Municipios de Guadalajara')+' · '+link('/madrid/','Municipios de Madrid')+' · '+link('/#guias-tdt','Guías de TDT y UHD')+'</p>')+'</main>';
export function renderGuide(shell){
 const title='CMM y Telemadrid: guía TDT del Henares | Antenista Cerca';
 let h=shell.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+e(title)+'</title>')
 .replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/gi,'$1'+e(guideDescription))
 .replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/gi,'$1'+e(title))
 .replace(/(<link\s+rel="canonical"\s+href=")[^"]*/i,'$1'+url)
 .replace(/(<meta\s+property="og:url"\s+content=")[^"]*/i,'$1'+url)
 .replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,'')
 .replace(/<a class="ac-community-menu" aria-current="page"/g,'<a class="ac-community-menu"')
 .replace(/href="#(servicios|guias|mantenimiento|preguntas|administradores)"/g,(_,id)=>id==='servicios'?'href="/#servicios"':'href="/comunidades/#'+id+'"');
 // Shared header should lead to the actual home sections, not nonexistent anchors.
 h=h.replace(/href="#(zonas|guias-tdt|soluciones-canales|ac-consulta|comunidades)"/g,(_,id)=>id==='ac-consulta'?'href="#contacto"':'href="/#'+id+'"');
 h=h.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i,main).replace('<span class="ac-foot-location">Zona norte · Castilla y León</span>','<span class="ac-foot-location">Madrid · Guadalajara · Toledo</span>');
 const article={'@context':'https://schema.org','@type':'Article',headline:guideTitle,description:guideDescription,datePublished:guideDate,dateModified:guideDate,inLanguage:'es-ES',mainEntityOfPage:{'@type':'WebPage','@id':url},author:{'@type':'Organization',name:'Antenista Cerca'},publisher:{'@type':'Organization',name:'Antenista Cerca'}};
 h=h.replace('</head>','<script type="application/ld+json">'+JSON.stringify(article)+'</script></head>');
 assert.equal((h.match(/<h1\b/g)||[]).length,1);
 assert(h.includes('href="'+url+'"'));
 return h;
}
const teaser=(title,label='Leer la guía →')=>'<p class="ac-pro-note" data-henares-guide><strong>'+e(title)+'</strong> '+link(guideRoute,label)+'</p>';
export function insertBeforeSectionEnd(h,id,addition){
 const s=h.search(new RegExp('<section\\b[^>]*\\bid="'+id+'"'));assert(s>=0,'Falta sección '+id);
 const end=h.indexOf('</section>',s);assert(end>=0);
 // Insert in the existing wrap, just before its closing div, or before section closing.
 const div=h.lastIndexOf('</div>',end);
 const pos=div>=s?div:end;
 const result=h.slice(0,pos)+addition+h.slice(pos);
 assert.equal(result.replace(addition,''),h);
 return result;
}
export function applyHenaresGuide(root='public'){
 const changed=[];
 const save=(rel,fn)=>{const file=path.join(root,rel),h=fs.readFileSync(file,'utf8');assert(!h.includes('data-henares-guide'),rel+' duplicada');fs.writeFileSync(file,fn(h));changed.push(rel);};
 save('index.html',h=>insertBeforeSectionEnd(h,'guias-tdt',teaser('¿Te falta Castilla-La Mancha TV o Telemadrid?')));
 save('guadalajara/index.html',h=>insertBeforeSectionEnd(h,'tdt-madrid-guadalajara',teaser('CMM no se ve, aunque los demás canales funcionan.','Consultar la guía por síntomas →')));
 save('madrid/index.html',h=>insertBeforeSectionEnd(h,'ayuda-tdt-comunidades',teaser('¿Quieres recibir CMM y Telemadrid?')));
 for(const [route,title,a,b] of localCases){
  assert(['madrid','guadalajara'].includes(RF.municipalities[route]?.area),route);
  const addition='<article class="ac-pro-card" id="cmm-telemadrid-local" data-henares-guide><h3>'+e(title)+'</h3><p>'+e(a)+'</p><p>'+e(b)+'</p><p>'+link(guideRoute,'Guía de CMM y Telemadrid en el Henares →')+'</p></article>';
  save(route+'/index.html',h=>insertBeforeSectionEnd(h,'canales-tdt',addition));
 }
 const shell=fs.readFileSync(path.join(root,'comunidades/index.html'),'utf8');
 const target=path.join(root,guideRoute,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,renderGuide(shell));
 const core=path.join(root,'sitemaps/sitemap-core.xml'), sitemap=fs.existsSync(core)?core:path.join(root,'sitemap.xml');
 const xml=fs.readFileSync(sitemap,'utf8');
 if(xml.includes('</urlset>')&&!xml.includes('<loc>'+url+'</loc>'))fs.writeFileSync(sitemap,xml.replace('</urlset>','<url><loc>'+url+'</loc><lastmod>'+guideDate+'</lastmod></url>\n</urlset>'));
 updateDates(root,changed,guideDate);
 console.log('GUÍA HENARES OK: '+localCases.length+' respuestas locales, 1 guía, 3 accesos generales.');
 return changed;
}
