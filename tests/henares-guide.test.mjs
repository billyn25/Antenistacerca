import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {guideRoute,guideDate,localCases,insertBeforeSectionEnd} from '../scripts/henares-guide.mjs';
import {RF,TV} from '../professional-content.mjs';
const root='public';
const read=route=>fs.readFileSync(path.join(root,route.replace(/^\//,''),'index.html'),'utf8');
const guide=()=>read(guideRoute);
test('guide is a unique standalone page with correct scope, RF and links',()=>{
 const html=guide();
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.match(html,/canonical" href="https:\/\/antenistacerca\.es\/guias\/cmm-telemadrid-corredor-henares\//);
 assert.match(html,/UHF 28 · 530 MHz/);assert.match(html,/UHF 29 · 538 MHz/);
 assert.match(html,/UHF 38 · 610 MHz/);assert.match(html,/UHF 33 · 570 MHz/);
 assert.match(html,/No por definición/);
 assert.match(html,/SAT-TDT por Hispasat/);assert.match(html,/ASTRA TV \(19,2° Este\)/);
 assert.match(html,/acceso autonómico depende de la comunidad autónoma/);
 assert.match(html,/href="https:\/\/wa.me\/34614789945/);
 assert.ok(!html.includes('aria-current="page" href="/comunidades/"'));
 assert.match(html, /<span class="ac-foot-location">Madrid · Guadalajara · Toledo<\/span>/);
 const body=html.match(/<main\b[\s\S]*?<\/main>/)[0];
 for(const [,href] of body.matchAll(/href="([^"]+)"/g)){
  if(href.startsWith('#'))assert(html.includes('id="'+href.slice(1)+'"'),href);
  else if(href.startsWith('/')){const [route,hash]=href.split('#');const target=read(route||'/');if(hash)assert(target.includes('id="'+hash+'"'),href);}
 }
 for(const url of Object.values(TV.sources))assert(!body.includes(url));
});
test('distinct local questions and exact area, no change outside targeted content',()=>{
 const questions=new Set(),texts=new Set();assert.equal(localCases.length,14);
 for(const [route,title,a,b] of localCases){
  assert(!questions.has(title));questions.add(title);
  for(const p of [a,b]){assert(!texts.has(p));texts.add(p);}
  const h=read(route);assert.equal((h.match(/id="cmm-telemadrid-local"/g)||[]).length,1,route);
  assert(h.includes(title));assert(h.includes('href="'+guideRoute+'"'));assert(h.includes('data-rf-area="'+RF.municipalities[route].area+'"'));
  assert(guide().includes('href="/'+route+'/"'));
  const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,route);
 }
 assert.equal(RF.municipalities['guadalajara/azuqueca-de-henares'].area,'madrid');
 assert.equal(RF.municipalities['guadalajara/alovera'].area,'guadalajara');
 for(const r of ['bizkaia/bilbao','cantabria/torrelavega','madrid/getafe'])assert(!read(r).includes('id="cmm-telemadrid-local"'));
 const fragment='<section id="sample"><div>original</div></section>';
 const out=insertBeforeSectionEnd(fragment,'sample','<p>new</p>');assert.equal(out.replace('<p>new</p>',''),fragment);
});
test('guide linked from home, Guadalajara, Madrid; production sitemap includes guide',()=>{
 for(const p of ['/','/guadalajara/','/madrid/'])assert(read(p).includes('href="'+guideRoute+'"'),p);
 const file=path.join(root,'sitemaps/sitemap-core.xml');
 if(fs.existsSync(file)){const xml=fs.readFileSync(file,'utf8');assert(xml.includes('<loc>https://antenistacerca.es'+guideRoute+'</loc><lastmod>'+guideDate+'</lastmod>'));}
});
