import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {guides} from './content/help-guides.mjs';
import {RF,keyOf} from './professional-content.mjs';
const date='2026-12-02';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=(id,label)=>`<a class="ac-pro-link" href="/#${id}">${label}</a>`;
const steps={
 'resintonizar-tdt':['Selecciona la entrada TV o el receptor externo.','Abre Ajustes → Canales o Emisión.','Selecciona Antena/Terrestre y búsqueda automática digital.','Guarda los canales y revisa la lista completa.'],
 'nuevos-canales-uhd':['Si el canal no aparece, resintoniza.','Si aparece pero no hay imagen, revisa la compatibilidad DVB-T2 y HEVC/H.265 UHD.','Si faltan todos los canales UHD, compara con otro televisor o con los vecinos.'],
 'diagnosticar-tdt':['Comprueba que el cable está bien conectado.','Prueba otro televisor en la misma toma, si dispones de él.','Anota las cadenas afectadas y comprueba si también fallan a los vecinos.']
};
const cards=items=>items.map(([id,title,a,b])=>`<article class="ac-pro-card" id="${id}"><h3>${title}</h3><p>${a}</p>${steps[id]?`<ol class="ac-guide-steps">${steps[id].map(step=>`<li>${step}</li>`).join('')}</ol>`:''}<p>${b}</p></article>`).join('');
const section=(id,title,body)=>`<section class="ac-pro" id="${id}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`;
const nav=(local=false)=>`<nav class="ac-pro-nav" aria-label="Ayuda y comunidades">${link('guias-tdt','Guías de TDT y UHD')}${link('comunidades','Comunidades de vecinos')}${local?link('control-accesos-comunidad','Control de accesos'):''}</nav>`;
function afterSection(h,id,content){
 const start=h.search(new RegExp('<section\\b[^>]*\\bid="'+id+'"'));
 assert.ok(start>=0,'No se encuentra '+id);
 const closing=h.indexOf('</section>',start);assert.ok(closing>=0,'Sección sin cierre: '+id);
 const end=closing+10;
 return h.slice(0,end)+content+h.slice(end);
}
function save(file,fn){const h=fs.readFileSync(file,'utf8');if(h.includes('data-ac-help="v1"'))return;const out=fn(h).replace('<body','<body data-ac-help="v1"');assert.equal((out.match(/<h1\b/g)||[]).length,(h.match(/<h1\b/g)||[]).length);fs.writeFileSync(file,out);}
function quickNav(h){
 const start=h.search(/<section class="hero/);assert.ok(start>=0,'Falta hero');const end=h.indexOf('</section>',start)+10;return h.slice(0,end)+'<div class="wrap">'+nav(true)+'</div>'+h.slice(end);
}
const root='public';
const towns=JSON.parse(fs.readFileSync('src/localidades.json','utf8'));
save(path.join(root,'index.html'),h=>afterSection(afterSection(quickNav(h),'soluciones-canales',section('guias-tdt','Guías para sintonizar y solucionar problemas de TDT',`<div class="ac-pro-grid">${cards(guides.slice(0,3))}</div>`)),'servicios',section('comunidades','Instalación y reparación en comunidades de vecinos',`<div class="ac-pro-grid">${cards(guides.slice(3))}</div><p><a class="ac-pro-link" href="#ac-consulta">Consultar con el técnico</a></p>`)));
for(const d of towns){
 const area=RF.areas[RF.municipalities[keyOf(d)].area];
 save(path.join(root,keyOf(d),'index.html'),h=>{
 const help=`<div class="ac-pro-grid"><article class="ac-pro-card"><h3>¿No encuentras los canales nuevos?</h3><p>En el área de ${esc(area.name)}, busca RGE2 en UHF ${area.channels.RGE2} para las versiones UHD y MPE5 en UHF ${area.channels.MPE5} para La Séptima. Empieza por una búsqueda automática. Si faltan todos los canales de uno de esos grupos, compara la recepción con otro televisor o con tus vecinos.</p><p>${link('resintonizar-tdt','Cómo resintonizar el televisor')} · ${link('nuevos-canales-uhd','Compatibilidad UHD y La Séptima')}</p></article><article class="ac-pro-card"><h3>Servicios para comunidades en ${esc(d.localidad)}</h3><p>Consulta instalación y reparación de antenas colectivas, porteros, videoporteros y sistemas de acceso con llaveros de proximidad.</p><p>${link('antena-comunitaria','Antenas colectivas')} · ${link('videoportero-comunidad','Videoporteros')} · ${link('control-accesos-comunidad','Controles de acceso')}</p></article></div>`;
 return afterSection(quickNav(h),'canales-tdt',section('ayuda-tdt-comunidades','Ayuda con la TDT y las instalaciones comunitarias',help));
 });
}
const provinces=[...new Set(towns.map(d=>d.provinciaSlug))];
for(const p of provinces)save(path.join(root,p,'index.html'),h=>h.replace('</main>',section('ayuda-tdt-comunidades','Guías de televisión y servicios para comunidades',nav(true))+'</main>'));
const dir=path.join(root,'sitemaps');
const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>f.endsWith('.xml')).map(f=>path.join(dir,f)):[path.join(root,'sitemap.xml')];
const urls=new Set(['https://antenistacerca.es/',...towns.map(d=>'https://antenistacerca.es/'+keyOf(d)+'/'),...provinces.map(p=>'https://antenistacerca.es/'+p+'/')]);
for(const f of files){let xml=fs.readFileSync(f,'utf8');xml=xml.replace(/(<loc>)([^<]+)(<\/loc>)(?:\s*<lastmod>([^<]*)<\/lastmod>)?/g,(all,a,url,b,old)=>urls.has(url)&&(!old||old<date)?a+url+b+'<lastmod>'+date+'</lastmod>':all);fs.writeFileSync(f,xml);}
console.log('GUÍAS Y COMUNIDADES OK: '+towns.length+' municipios, '+provinces.length+' provincias y portada.');
