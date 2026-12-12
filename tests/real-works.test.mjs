import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {WORKS,RADIUS_KM,distance,matches,section,insertWorks,routeOf} from '../scripts/real-works.mjs';
const coords=JSON.parse(fs.readFileSync('content/municipal-coordinates.json','utf8')).municipalities;
const towns=JSON.parse(fs.readFileSync('src/localidades.json','utf8'));
const byKey = new Map(towns.map(t=>[routeOf(t),t]));
test('case facts, genuine municipality and real distance',()=>{
 assert.equal(distance(coords[WORKS[0].key],coords[WORKS[0].key]),0);
 for(const w of WORKS)assert(coords[w.key]&&byKey.get(w.key));
 assert(matches(byKey.get(WORKS[0].key),coords).find(x=>x.local).work===WORKS[0]);
 assert(matches(byKey.get(WORKS[1].key),coords).find(x=>x.local).work===WORKS[1]);
 for(const t of towns)for(const m of matches(t,coords))assert(m.km<=RADIUS_KM);
 for(const key of ['guadalajara/marchamalo','guadalajara/cabanillas-del-campo','guadalajara/azuqueca-de-henares','guadalajara/alovera'])assert(matches(byKey.get(key),coords).some(x=>x.work===WORKS[1]&&!x.local),key);
 assert(matches(byKey.get('madrid/torrejon-de-ardoz'),coords).some(x=>x.work===WORKS[0]&&!x.local));
 assert.equal(matches(byKey.get('leon/leon'),coords).length,0);
 assert(matches(byKey.get('bizkaia/ugao-miraballes'),coords).some(x=>x.work===WORKS[4]&&!x.local));
 assert(matches(byKey.get('bizkaia/zeberio'),coords).some(x=>x.work===WORKS[4]&&x.local));
 assert(matches(byKey.get('gipuzkoa/hondarribia'),coords).some(x=>x.work===WORKS[5]&&x.local));
 assert(matches(byKey.get('gipuzkoa/irun'),coords).some(x=>x.work===WORKS[5]&&!x.local));
 assert(matches(byKey.get('gipuzkoa/elgoibar'),coords).some(x=>x.work===WORKS[6]&&x.local));
 assert(matches(byKey.get('gipuzkoa/eibar'),coords).some(x=>x.work===WORKS[6]&&!x.local));
 assert(matches(byKey.get('madrid/torrejon-de-ardoz'),coords).some(x=>x.work===WORKS[9]&&x.local));
 assert(matches(byKey.get('bizkaia/markina-xemein'),coords).some(x=>x.work===WORKS[12]&&x.local));
 assert(matches(byKey.get('cantabria/ruiloba'),coords).some(x=>x.work===WORKS[18]&&x.local));
 assert(matches(byKey.get('cantabria/comillas'),coords).some(x=>x.work===WORKS[18]&&!x.local));
 assert(matches(byKey.get('bizkaia/karrantza'),coords).some(x=>x.work===WORKS[17]&&x.local));
 assert(matches(byKey.get('bizkaia/lanestosa'),coords).some(x=>x.work===WORKS[17]&&!x.local));
 assert(matches(byKey.get('burgos/valle-de-mena'),coords).some(x=>x.work===WORKS[16]&&x.local));
 assert(matches(byKey.get('asturias/ribadesella'),coords).some(x=>x.work===WORKS[15]&&x.local));
 assert(matches(byKey.get('asturias/caravia'),coords).some(x=>x.work===WORKS[15]&&!x.local));
 assert(matches(byKey.get('navarra/eneriz'),coords).some(x=>x.work===WORKS[14]&&x.local));
 assert(matches(byKey.get('navarra/ucar'),coords).some(x=>x.work===WORKS[14]&&!x.local));
 assert(matches(byKey.get('cantabria/torrelavega'),coords).some(x=>x.work===WORKS[13]&&x.local));
 assert(matches(byKey.get('cantabria/cartes'),coords).some(x=>x.work===WORKS[13]&&!x.local));
 assert(matches(byKey.get('bizkaia/berriatua'),coords).some(x=>x.work===WORKS[12]&&!x.local));
 assert(matches(byKey.get('alava/amurrio'),coords).some(x=>x.work===WORKS[11]&&x.local));
 assert(matches(byKey.get('alava/laudio-llodio'),coords).some(x=>x.work===WORKS[11]&&!x.local));
 assert(matches(byKey.get('bizkaia/urduliz'),coords).some(x=>x.work===WORKS[10]&&x.local));
 assert(matches(byKey.get('bizkaia/karrantza'),coords).some(x=>x.work===WORKS[8]&&x.local));
 assert(matches(byKey.get('bizkaia/lanestosa'),coords).some(x=>x.work===WORKS[8]&&!x.local));
 assert(matches(byKey.get('palencia/saldana'),coords).some(x=>x.work===WORKS[7]&&x.local));
 assert(matches(byKey.get('palencia/villaluenga-de-la-vega'),coords).some(x=>x.work===WORKS[7]&&!x.local));
 for(const [key,work] of [['bizkaia/lemoa',WORKS[2]],['bizkaia/amorebieta-etxano',WORKS[2]],['alava/elciego',WORKS[3]],['la-rioja/logrono',WORKS[3]]])assert(matches(byKey.get(key),coords).some(x=>x.work===work&&!x.local),key);
});
test('residencia de Santa María la Real de Nieva: ubicación auténtica y sin atribución a otras localidades',()=>{
 const work=WORKS.find(w=>w.id==='trabajo-central-rover-nieva');
 assert.equal(work.key,'segovia/santa-maria-la-real-de-nieva');
 assert.match(work.summary,/Rover Polar SAT.*residencia de mayores.*problema eléctrico/);
 assert(!work.community,'La residencia no es una comunidad de vecinos');
 const actual=byKey.get(work.key),nearby=byKey.get('segovia/nieva'),far=byKey.get('segovia/cuellar');
 assert(matches(actual,coords).some(m=>m.work===work&&m.local));
 assert(matches(nearby,coords).some(m=>m.work===work&&!m.local));
 assert(!matches(far,coords).some(m=>m.work===work));
 const block=section(matches(nearby,coords),'near',nearby);
 assert.match(block,/Trabajo en Santa María la Real de Nieva · a unos 2 km de Nieva/);
 assert.match(block,/href="\/segovia\/santa-maria-la-real-de-nieva\/#trabajo-central-rover-nieva"/);
 assert.doesNotMatch(block,/Trabajo realizado en Nieva/);
});
test('Olatz case documents dual TDT reception only in Mutriku and links from nearby Deba',()=>{
 const work=WORKS.find(w=>w.id==='trabajo-tdt-olatz-mutriku');
 assert.equal(work.key,'gipuzkoa/mutriku');
 assert.equal(work.edited,'2026-12-12');
 assert.match(work.summary,/TDT de España y Francia.*Ellipse.*AVANT 12/);
 assert.match(work.detail,/reflejadas.*MER.*ganancia.*4G y 5G.*no garantiza/);
 assert.doesNotMatch(JSON.stringify(work),/kostola/i);
 const actual=byKey.get(work.key), near=byKey.get('gipuzkoa/deba');
 assert(matches(actual,coords).some(m=>m.work===work&&m.local));
 assert(matches(near,coords).some(m=>m.work===work&&!m.local));
 const block=section(matches(near,coords),'near',near);
 assert.match(block,/href="\/gipuzkoa\/mutriku\/#trabajo-tdt-olatz-mutriku"/);
 assert.doesNotMatch(block,/Trabajo realizado en Deba/);
});
test('nearby cases explicitly distinguish location and link to municipal work, not false local claims',()=>{
 const town=byKey.get('guadalajara/marchamalo');
 const block=section(matches(town,coords),'near',town);
 assert.match(block,/Trabajo en Guadalajara · a unos 5 km de Marchamalo/);
 assert.match(block,/en línea recta entre los puntos de referencia municipales/);
 assert.match(block,/href="\/guadalajara\/guadalajara\/#trabajo-antena-guadalajara"/);
 assert.doesNotMatch(block,/Trabajo realizado en Marchamalo/);
 const local=section(matches(byKey.get(WORKS[1].key),coords),'near',byKey.get(WORKS[1].key));
 assert.match(local,/Sustitución de la antena, el amplificador de mástil, el cable coaxial y la fuente de alimentación/);
 const igorre=section(matches(byKey.get(WORKS[2].key),coords),'near',byKey.get(WORKS[2].key));
 assert.match(igorre,/Instalación de una antena TDT Televés Ellipse/);
 const laguardia=section(matches(byKey.get(WORKS[3].key),coords),'near',byKey.get(WORKS[3].key));
 assert.match(laguardia,/dos antenas Zenit orientadas hacia repetidores diferentes/);
 const fixture='<html><head><title>Original</title></head><body><main><section class="hero x"><h1>Título original</h1></section><section class="other">Contenido original</section></main></body></html>';
 const result=insertWorks(fixture,block,'near');
 assert.equal(result.replace('<link id="ac-works-style" rel="stylesheet" href="/assets/trabajos-reales-v12.css"><script defer src="/assets/trabajos-lightbox-v1.js"></script>','').replace(block,''),fixture);
 assert(result.indexOf('id="trabajos-reales"')>result.indexOf('Título original'));
 assert(result.indexOf('id="trabajos-reales"')<result.indexOf('Contenido original'));
});
test('produced pages and assets are intact and local links resolve',()=>{
 const provinces=[...new Set(WORKS.map(w=>w.key.split('/')[0]))];
 assert.equal(WORKS.length,21);
 const home=fs.readFileSync('public/index.html','utf8');assert.match(home,/ac-works-count-21/);assert.equal((home.match(/class="ac-work-card"/g)||[]).length,21);
 const pages=[['index.html',WORKS],['comunidades/index.html',WORKS.filter(w=>w.community)],...provinces.map(p=>[p+'/index.html',WORKS.filter(w=>w.key.startsWith(p+'/'))])];
 for(const town of towns){
   const works=matches(town,coords).map(x=>x.work);
   if(works.length)pages.push([routeOf(town)+'/index.html',works]);
 }
 for(const [name,works] of pages){
  const html=fs.readFileSync('public/'+name,'utf8');
  assert.equal((html.match(/id="trabajos-reales"/g)||[]).length,1,name);
  assert.equal((html.match(/id="ac-works-style"/g)||[]).length,1,name);
  assert.equal((html.match(/trabajos-lightbox-v1.js/g)||[]).length,1,name);
  for(const work of works){
   assert(html.includes('id="'+work.id+'"'),name+' '+work.id);
   assert(html.includes('src="'+work.image+'"'),name+' '+work.image);
   const source=fs.readFileSync('src'+work.image);
   assert.deepEqual(fs.readFileSync('public'+work.image),source);
  }
 }
 assert(!fs.readFileSync('public/leon/leon/index.html','utf8').includes('id="trabajos-reales"'));
 assert.match(fs.readFileSync('public/guadalajara/guadalajara/index.html','utf8'),/id="tdt"/);
 assert.match(fs.readFileSync('public/index.html','utf8'),/href="\/madrid\/alcala-de-henares\/#trabajo-central-alcala"/);
 assert.match(fs.readFileSync('public/index.html','utf8'),/href="\/guadalajara\/guadalajara\/#trabajo-antena-guadalajara"/);
 assert.equal(pages.length,towns.filter(t=>matches(t,coords).length).length+2+provinces.length);
});
