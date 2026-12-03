import test from 'node:test';
import assert from 'node:assert/strict';
import {addCommunityButton,renderCommunity} from '../scripts/communities-page.mjs';
import {guides,faqs} from '../content/communities.mjs';
const home='<html><head><title>Inicio</title><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="https://antenistacerca.es/"></head><body><header>Cabecera</header><main><h1>Inicio</h1><p>Original</p></main><footer>Pie</footer></body></html>';
test('acceso visible arriba sin sustituir contenido y sin duplicar el botón',()=>{
 const out=addCommunityButton(home);
 assert.ok(out.indexOf('href="/comunidades/"')<out.indexOf('<main>'));
 assert.ok(out.includes('<main><h1>Inicio</h1><p>Original</p></main>'));
 assert.equal(addCommunityButton(out),out);
});
test('página propia, SEO y contactos diferenciados, sin perder el pie',()=>{
 const out=renderCommunity(addCommunityButton(home));
 assert.match(out,/canonical" href="https:\/\/antenistacerca.es\/comunidades\//);
 assert.match(out,/noindex,nofollow/);
 assert.match(out,/Reparación puntual/);
 assert.match(out,/Mantenimiento periódico/);
 assert.match(out,/wa.me\/34641589394/);
 assert.match(out,/wa.me\/34614789945/);
 assert.match(out,/<footer>Pie<\/footer>/);
 for(const [id] of guides)assert.ok(out.includes('id="'+id+'"'));
 for(const [q] of faqs)assert.ok(out.includes(q));
 const ids=[...out.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
});
