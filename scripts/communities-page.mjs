import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {services,guides,faqs} from '../content/communities.mjs';
const route='/comunidades/',url='https://antenistacerca.es'+route;
const title='Mantenimiento y reparación para comunidades de vecinos | Antenista Cerca';
const desc='Mantenimiento periódico y reparaciones puntuales de antenas colectivas, porteros, videoporteros y control de accesos. Guías para comunidades y administradores.';
const navLink='<a class="ac-community-menu" href="/comunidades/"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21h18M5 21V4h10v17M15 9h4v12M8 8h4M8 12h4M8 16h4"/></svg><span>Comunidades</span></a>';
const style='<link id="ac-communities-style" rel="stylesheet" href="/assets/communities-v2.css">';
export function addCommunityButton(h,active=false){
 if(h.includes('class="ac-community-menu"'))return h;
 if(!h.includes('</header>'))return h;
 const link=active?navLink.replace(' href=', ' aria-current="page" href='):navLink;
 const nav=/<nav id="ac-navigation"[^>]*>[\s\S]*?<\/nav>/;
 let out=h.replace(nav,match=>match.replace('</nav>',link+'</nav>'));
 if(out===h)out=h.replace('</header>','<nav aria-label="Comunidades">'+link+'</nav></header>');
 return out.includes(style)?out:out.replace('</head>',style+'</head>');
}
export function neutralCommunityContact(h){
 const cta='<a class="btn ac-community-contact" href="#contacto">Contactar con el técnico</a>';
 return h.replace(/<div class="hcontact">[\s\S]*?<\/div>/,'<div class="hcontact">'+cta+'</div>')
 .replace(/<div class="mobilebar" data-nosnippet>[\s\S]*?<\/div>/,'<div class="mobilebar" data-nosnippet><a href="#contacto" style="grid-column:1/-1">Contactar con el técnico</a></div>');
}
const section=(id,title,body)=>`<section class="ac-community-section" id="${id}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`;
const serviceCards=services.map(([id,h,p])=>`<article class="ac-community-card" id="${id}"><h3>${h}</h3><p>${p}</p></article>`).join('');
const guideCards=guides.map(([id,h,steps,p])=>`<article class="ac-community-card" id="${id}"><h3>${h}</h3><ol>${steps.map(s=>'<li>'+s+'</li>').join('')}</ol><p>${p}</p></article>`).join('');
const contact=(label,number,display)=>`<article class="ac-community-card"><h3>${label}</h3><a class="ac-community-cta" href="https://wa.me/34${number}?text=Hola%2C%20necesito%20asistencia%20para%20una%20comunidad%20de%20vecinos.">Enviar WhatsApp</a><a class="ac-community-call" href="tel:+34${number}">Llamar al ${display}</a></article>`;
const main=`<main class="ac-community-page"><section class="ac-community-hero"><div class="wrap"><a class="ac-community-back" href="/">Inicio</a><span class="ac-community-eyebrow">Comunidades · Administradores de fincas</span><h1>Mantenimiento y reparaciones para comunidades de vecinos</h1><p>Antenas colectivas, porteros, videoporteros y controles de acceso. Solicita una reparación puntual o consulta un plan de mantenimiento para tu edificio.</p><div class="ac-community-actions"><a class="ac-community-cta" href="#contacto">Solicitar asistencia</a><a class="ac-community-secondary" href="#mantenimiento">Consultar mantenimiento</a></div></div></section><div class="wrap ac-community-nav"><a href="#mantenimiento">Mantenimiento y averías</a><a href="#servicios">Servicios</a><a href="#guias">Guías prácticas</a><a href="#preguntas">Preguntas frecuentes</a></div>${section('mantenimiento','Dos formas de atender tu comunidad',`<div class="ac-community-grid"><article class="ac-community-card"><h3>Reparación puntual</h3><p>Para una incidencia concreta, sin contratar un mantenimiento. Revisamos los síntomas, localizamos la avería y valoramos la reparación necesaria.</p><ul><li>Pérdida de señal o canales en varias viviendas.</li><li>Portal sin llamada, audio, imagen o apertura.</li><li>Fallos en lectores o equipos comunes.</li></ul><a href="#contacto">Solicitar una reparación →</a></article><article class="ac-community-card"><h3>Mantenimiento periódico</h3><p>Para comunidades que prefieren programar revisiones y disponer de un seguimiento técnico de sus instalaciones.</p><ul><li>Comprobación de señal y equipos de distribución.</li><li>Revisión funcional de porteros y accesos.</li><li>Registro de incidencias y propuestas de mejora.</li></ul><a href="#contacto">Consultar un presupuesto de mantenimiento →</a></article></div>`)}${section('servicios','Instalaciones y equipos comunitarios',`<div class="ac-community-grid three">${serviceCards}</div>`)}${section('guias','Guías prácticas para vecinos y administradores',`<p>Qué comprobar antes de comunicar una avería, cómo describirla y cuándo solicitar asistencia especializada.</p><div class="ac-community-grid">${guideCards}</div>`)}${section('administradores','Cómo organizar un aviso o presupuesto',`<div class="ac-community-card"><ol><li>Facilita la localidad, dirección y persona de contacto autorizada.</li><li>Describe qué equipo falla, desde cuándo y cuántas viviendas están afectadas.</li><li>Indica si necesitas una reparación, renovación o mantenimiento periódico.</li><li>Coordina el acceso a las zonas comunes y solicita por escrito el alcance de la intervención.</li></ol><p>Para presupuestos de mantenimiento, conviene acordar equipos incluidos, frecuencia de revisión y condiciones de asistencia.</p></div>`)}${section('preguntas','Preguntas frecuentes',faqs.map(([q,a])=>`<details class="ac-community-faq"><summary>${q}</summary><p>${a}</p></details>`).join(''))}${section('contacto','Contacta con el técnico de tu zona',`<p><strong>Preferiblemente por WhatsApp:</strong> deja el municipio y una breve descripción de lo que necesitas. Te responderemos lo antes posible.</p><div class="ac-community-grid">${contact('Norte y Castilla y León','641589394','641 589 394')}${contact('Madrid, Toledo y Guadalajara','614789945','614 78 99 45')}</div><p><a href="/#zonas">Consultar localidades atendidas</a></p>`)}</main>`;
export function renderCommunity(home){
 let h=home.replace(navLink,'').replace(/<div class="ac-community-top">[\s\S]*?<\/div><\/div>/,'').replace(/<link id="ac-communities-style"[^>]*>/,'').replace(/<main\b[^>]*>[\s\S]*?<\/main>/i,main)
 .replace(/<title>[\s\S]*?<\/title>/i,'<title>'+title+'</title>')
 .replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/gi,'$1'+desc)
 .replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/gi,'$1'+title)
 .replace(/(<link\s+rel="canonical"\s+href=")[^"]*/i,'$1'+url)
 .replace(/(<meta\s+property="og:url"\s+content=")[^"]*/i,'$1'+url)
 .replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,'')
 .replace(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/gi,'')
 .replace(/href="#(zonas|guias-tdt|comunidades|soluciones-canales|ac-consulta)"/g,(m,id)=>id==='ac-consulta'?'href="#contacto"':'href="/#'+id+'"')
 .replace('</head>',style+'</head>');
 assert.equal((h.match(/<h1\b/g)||[]).length,1);
 assert.ok(h.includes('href="'+url+'"'));
 return neutralCommunityContact(addCommunityButton(h,true));
}
export function applyCommunity(root='public'){
 const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const folder=path.join(root,'comunidades');fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'index.html'),renderCommunity(home));
 let count=0;
 const walk=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,entry.name);if(entry.isDirectory()){if(f!==folder)walk(f);}else if(entry.name.endsWith('.html')){const h=fs.readFileSync(f,'utf8'),out=addCommunityButton(h);if(out!==h){fs.writeFileSync(f,out);count++;}}}};
 walk(root);
 const core=path.join(root,'sitemaps','sitemap-core.xml'), sitemap=fs.existsSync(core)?core:path.join(root,'sitemap.xml');
 let xml=fs.readFileSync(sitemap,'utf8');if(xml.includes('</urlset>')&&!xml.includes('<loc>'+url+'</loc>'))fs.writeFileSync(sitemap,xml.replace('</urlset>','<url><loc>'+url+'</loc><lastmod>2026-12-03</lastmod></url>\n</urlset>'));
 console.log('COMUNIDADES OK: página independiente y acceso superior en '+count+' páginas.');
}
