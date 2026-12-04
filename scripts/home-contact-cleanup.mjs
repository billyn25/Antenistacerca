import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {updateDates} from './real-works.mjs';

const CTA='<a class="btn ac-home-contact-cta" href="#contactos-zonas-inicio">Contactar con el técnico</a>';
const style='<style id="ac-home-contact-cleanup">#contactos-zonas-inicio{scroll-margin-top:110px}.ac-home-contact-cta{background:#0a3f73;color:#fff!important;min-height:44px;white-space:normal;text-align:center}.hero .actions .ac-home-contact-cta{min-width:205px}.ac-home-contact-cta:focus-visible{outline:3px solid #edaa46;outline-offset:3px}@media(max-width:640px){.hcontact .ac-home-contact-cta{font-size:12px;padding:9px 11px;max-width:132px;line-height:1.15}.hero .actions .ac-home-contact-cta{min-width:140px;max-width:100%}#contactos-zonas-inicio{scroll-margin-top:20px}}</style>';
export function simplifyHome(html) {
 if(html.includes('id="ac-home-contact-cleanup"'))return html;
 const edits=[
  [/<div class="hcontact"><a class="tel" href="tel:\+34641589394">641 589 394<\/a>\s*<a class="btn green" href="https:\/\/wa\.me\/34641589394">WhatsApp<\/a><\/div>/,'<div class="hcontact">'+CTA+'</div>'],
  [/<div class="actions"><a class="btn red" href="tel:\+34641589394">☎ 641 589 394<small>Llamar ahora<\/small><\/a>\s*<a class="btn green" href="https:\/\/wa\.me\/34641589394">WhatsApp<small>Escríbenos<\/small><\/a><\/div>/,'<div class="actions">'+CTA+'</div>'],
  [/<a class="btn red" href="tel:\+34641589394">Llamar al 641 589 394<\/a>/,''],
  [/<div class="trust-call"><a class="trust-phone" href="tel:\+34641589394">☎ 641 589 394<\/a>\s*<a class="btn green" href="https:\/\/wa\.me\/34641589394">WhatsApp<\/a><\/div>/,''],
  [/<p class="ac-quick-fallback" data-ac-quick-fallback>[^<]*<a href="tel:\+34641589394">641 589 394<\/a>[^<]*<\/p>/,'<p class="ac-quick-fallback" data-ac-quick-fallback>Consulta los <a href="#contactos-zonas-inicio">contactos por zona</a>.</p>'],
  [/<p class="ac-quick-recipient" data-ac-recipient aria-live="polite">641 589 394<\/p>/,'<p class="ac-quick-recipient" data-ac-recipient aria-live="polite">Elige provincia para asignar el contacto de tu zona.</p>'],
  [/<div class="mobilebar" data-nosnippet><a href="tel:\+34641589394">☎ 641 589 394<\/a>\s*<a href="https:\/\/wa\.me\/34641589394">WhatsApp<\/a><\/div>/,'<div class="mobilebar" data-nosnippet><a href="#contactos-zonas-inicio" style="grid-column:1/-1">Contactar con el técnico</a></div>']
 ];
 let out=html;
 for(const [pattern,value] of edits){assert(pattern.test(out),'No se encontró elemento de portada: '+pattern);out=out.replace(pattern,value);}
 out=out.replace('</head>',style+'</head>');
 const preserved=[/<section[^>]*id="contactos-zonas-inicio"[\s\S]*?<\/section>/,/<section[^>]*id="trabajos-reales"[\s\S]*?<\/section>/,/<footer\b[\s\S]*?<\/footer>/,/<h1\b[\s\S]*?<\/h1>/,/<link\b[^>]*rel="canonical"[^>]*>/];
 for(const re of preserved){assert(html.match(re),'Elemento original ausente '+re);assert.equal(out.match(re)?.[0],html.match(re)[0],'Cambio no autorizado '+re);}
 return out;
}
export function applyHomeContactCleanup(root='public'){
 const f=path.join(root,'index.html'),before=fs.readFileSync(f,'utf8'),after=simplifyHome(before);
 fs.writeFileSync(f,after);updateDates(root,['index.html'],'2026-12-04');
 console.log('CONTACTOS PORTADA OK: cabecera y hero sin números repetidos, dos zonas y pie preservados.');
}
