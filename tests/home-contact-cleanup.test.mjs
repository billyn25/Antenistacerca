import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {simplifyHome} from '../scripts/home-contact-cleanup.mjs';
test('portada con dos zonas y botones sin teléfono duplicado',()=>{
 const h=fs.readFileSync('public/index.html','utf8');
 assert(h.includes('id="ac-home-contact-cleanup"'));
 const main=h.match(/<main\b[\s\S]*?<\/main>/)[0],header=h.match(/<header\b[\s\S]*?<\/header>/)[0],hero=h.match(/<section class="hero[^"]*"[\s\S]*?<\/section>/)[0];
 for(const part of [header,hero]){
  assert(part.includes('href="#contactos-zonas-inicio"'));
  assert(!part.includes('href="tel:'));
  assert(!part.includes('https://wa.me/'));
 }
 assert.equal((main.match(/641 589 394/g)||[]).length,1);
 assert.equal((main.match(/614 78 99 45/g)||[]).length,1);
 for(const id of ['trabajos-reales','contactos-zonas-inicio','ac-consulta','ac-technician','provincias-norte','acceso-guadalajara'])assert(h.includes('id="'+id+'"'),id);
 assert(h.includes('data-ac-quick-form'));
 assert(h.includes('technician-contact-v1.js'));
 assert(h.includes('trabajos-lightbox-v1.js'));
 assert.equal(simplifyHome(h),h);
 const footer=h.match(/<footer\b[\s\S]*?<\/footer>/)[0];
 assert(footer.includes('tel:+34641589394')&&footer.includes('tel:+34614789945'));
});
