import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {localHelp} from '../scripts/guadalajara-focus.mjs';
const root='public';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('twelve municipalities receive one unique useful block, with working links',()=>{
 const headings=new Set(),paragraphs=new Set();
 for(const [slug,record] of Object.entries(localHelp)){
  const [name,heading,a,b,href]=record;
  assert(!headings.has(heading)); headings.add(heading);
  for(const text of [a,b]){assert(!paragraphs.has(text));paragraphs.add(text);}
  const p='guadalajara/'+slug+'/index.html';const html=read(p);
  assert.equal((html.match(/id="consulta-local-guadalajara"/g)||[]).length,1,p);
  assert(html.includes(heading),p);assert(html.includes(name),p);
  assert(html.indexOf('id="consulta-local-guadalajara"')<html.indexOf('id="servicios"'),p);
  const [route,frag]=href.split('#');
  const target=route?read(route.replace(/^\//,'')+'index.html'):html;
  if(frag)assert(target.includes('id="'+frag+'"'),p);
  assert(html.includes('id="contacto"'),p);
  assert(html.includes('href="/guadalajara/#guadalajara-accesos"'),p);
 }
 assert.equal(headings.size,12);
});
test('home retains North and Madrid, with Guadalajara linked; province retains directory',()=>{
 const home=read('index.html'), province=read('guadalajara/index.html');
 for(const id of ['provincias-norte','servicio-madrid','trabajos-reales','zonas','acceso-guadalajara'])assert(home.includes('id="'+id+'"'),id);
 assert(home.indexOf('id="provincias-norte"')<home.indexOf('id="acceso-guadalajara"'));
 assert(province.includes('id="localidades"'));
 for(const slug of Object.keys(localHelp))assert(province.includes('href="/guadalajara/'+slug+'/"'),slug);
 for(const p of ['madrid/index.html','madrid/alcala-de-henares/index.html','bizkaia/index.html','bizkaia/bilbao/index.html','asturias/oviedo/index.html'])assert(!read(p).includes('id="ac-guadalajara-style"'),p);
 assert(fs.existsSync(root+'/assets/guadalajara-focus-v1.css'));
});
