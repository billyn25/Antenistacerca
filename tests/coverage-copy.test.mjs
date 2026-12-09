import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simplifyCoverage} from '../scripts/coverage-copy.mjs';
test('clarifica la cobertura sin prometer un plazo ni alterar los contactos',()=>{
 const before='<h1>Antenista Cerca</h1><p>El mismo equipo, dos zonas de atención. Elige dónde necesitas la instalación o reparación.</p><p>Para consultar disponibilidad, condiciones del trabajo o presupuesto, contacta directamente con el técnico. La información de localidades describe zonas de servicio; no identifica una oficina o establecimiento en cada municipio.</p><a href="tel:+34614789945">Madrid</a><a href="tel:+34641589394">Norte</a>';
 const after=simplifyCoverage(before);
 assert.match(after,/antenista disponible más cercano/);
 assert.doesNotMatch(after,/oficina/);
 assert.match(after,/<a href="tel:\+34614789945">Madrid<\/a><a href="tel:\+34641589394">Norte<\/a>/);
 assert.equal(simplifyCoverage(after),after);
});
test('retira solo las referencias externas de carácter técnico',()=>{
 const contents='<p class="ac-pro-note"><a href="https://www.televes.com/es/">Referencia técnica del servicio</a></p><p>La recepción depende de la señal. Referencias de las emisiones: <a href="https://www.cmmedia.es/play/en-directo">Castilla-La Mancha Media</a> · <a href="https://www.telemadrid.es/donde-ver-telemadrid/">Telemadrid</a>.</p><a href="https://www.aepd.es">Privacidad</a><a href="/guias/cmm-telemadrid-corredor-henares/">Guía</a>';
 assert.equal(simplifyCoverage(contents),'<p>La recepción depende de la señal.</p><a href="https://www.aepd.es">Privacidad</a><a href="/guias/cmm-telemadrid-corredor-henares/">Guía</a>');
});
