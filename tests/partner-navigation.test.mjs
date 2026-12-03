import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {runtime} from '../scripts/mobile-experience.mjs';
const read=p=>fs.readFileSync('public/'+p,'utf8');
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
test('las dos zonas tienen enlaces directos correctos y se conserva el Norte',()=>{
 const h=read('index.html');const block=h.match(/<section[^>]+id="contactos-zonas-inicio"[\s\S]*?<\/section>/)?.[0];assert(block);
 for(const n of ['34641589394','34614789945']){assert(block.includes('tel:+'+n));assert(block.includes('https://wa.me/'+n));}
 for(const id of ['trabajos-reales','provincias-norte','acceso-guadalajara','servicio-madrid','zonas'])assert(h.includes('id="'+id+'"'),id);
 assert(h.indexOf('id="contactos-zonas-inicio"')<h.indexOf('id="trabajos-reales"'));
 assert(h.includes('/assets/hero-antenista-panorama-neutral.webp'));
 assert.equal(hash('public/assets/hero-antenista-panorama.webp'),'33afa9a51475a68e7a6b200903deee3f474728f1f1f03618c5cb5a6176496cc4');
 assert.equal(hash('public/assets/hero-antenista-panorama-neutral.webp'),'4577d97c842bacba28e56103bca588aa0d01d269b6e84159734af46e334597ce');
});
test('fichas con índice, anclas reales, heros de la zona adecuada y guías preservadas',()=>{
 for(const [p,central] of [['bizkaia/bilbao/index.html',false],['asturias/oviedo/index.html',false],['madrid/getafe/index.html',true],['madrid/arganzuela/index.html',true],['guadalajara/azuqueca-de-henares/index.html',true],['toledo/toledo/index.html',true]]){
  const h=read(p),index=h.match(/<nav[^>]+id="indice-averias"[\s\S]*?<\/nav>/)?.[0];assert(index,p);
  assert(h.includes(central?'/assets/hero-antenista-panorama-neutral.webp':'/assets/hero-antenista-panorama.webp'),p);
  assert(!h.includes(central?'/assets/hero-antenista-panorama.webp':'/assets/hero-antenista-panorama-neutral.webp'),p);
  assert(h.includes('href="tel:+'+(central?'34614789945':'34641589394')+'"'),p);
  for(const [,anchor] of index.matchAll(/href="#([^"]+)"/g))assert(h.includes('id="'+anchor+'"'),p+' '+anchor);
 }
 const g=read('guadalajara/index.html');
 for(const s of ['id="tdt-madrid-guadalajara"','UHF 28 · 530 MHz','UHF 29 · 538 MHz','UHF 38 · 610 MHz','UHF 33 · 570 MHz','id="guadalajara-accesos"','id="localidades"'])assert(g.includes(s),s);
 assert(read('guadalajara/azuqueca-de-henares/index.html').includes('/guadalajara/#tdt-madrid-guadalajara'));
 assert(read('index.html').includes('acceso-guadalajara'));
});
test('seleccionar provincia sincroniza CTA del hero sin quitar el subtítulo',()=>{
 const events={},province={value:'',selectedIndex:0,options:[{text:'Selecciona'},{text:'Guadalajara'}]},label={},form={dataset:{phone:'34641589394'},querySelector:s=>fields[s],addEventListener:(k,f)=>events[k]=f};
 const fields={'[name="province"]':province,'[name="locality"]':{},'[name="service"]':{},'[name="detail"]':{},'[data-ac-recipient]':label};
 const number={nodeType:3,nodeValue:'☎ 641 589 394'},small={nodeType:1,textContent:'Llamar ahora'},call={href:'tel:+34641589394',childNodes:[number,small]},wa={href:'https://wa.me/34641589394'};
 vm.runInNewContext('('+runtime.toString()+')()',{document:{querySelector:s=>s==='[data-ac-quick-form]'?form:null,querySelectorAll:s=>s.includes('main .hero')?(s.includes('tel:')?[call]:[wa]):[]},window:{}});
 province.value='guadalajara';province.selectedIndex=1;events.change();
 assert.equal(call.href,'tel:+34614789945');assert.equal(number.nodeValue,'☎ 614 78 99 45');assert.equal(wa.href,'https://wa.me/34614789945');assert.equal(small.textContent,'Llamar ahora');
 province.value='';province.selectedIndex=0;events.change();assert.equal(call.href,'tel:+34641589394');assert.equal(number.nodeValue,'☎ 641 589 394');
});
