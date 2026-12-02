import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {RF,keyOf} from '../professional-content.mjs';
import {guides} from '../content/help-guides.mjs';
const home=()=>fs.readFileSync('public/index.html','utf8');
test('Guías centrales únicas, con diagnóstico y servicios diferenciados',()=>{
 const h=home();
 for(const [id] of guides)assert.equal(h.split('id="'+id+'"').length-1,1);
 assert.match(h,/HEVC\/H\.265/);assert.match(h,/MIFARE/);
});
test('Enlaces municipales a guías centralizadas y datos RF del área real',()=>{
 const h=home(),towns=JSON.parse(fs.readFileSync('src/localidades.json','utf8'));
 for(const d of towns){
 const p=fs.readFileSync('public/'+keyOf(d)+'/index.html','utf8'),area=RF.areas[RF.municipalities[keyOf(d)].area];
 assert.equal(p.split('id="ayuda-tdt-comunidades"').length-1,1);
 assert.ok(p.includes('RGE2 en UHF '+area.channels.RGE2));
 assert.ok(p.includes('MPE5 en UHF '+area.channels.MPE5));
 for(const [,id] of p.matchAll(/href="\/#([^"]+)"/g))if(guides.some(g=>g[0]===id))assert.ok(h.includes('id="'+id+'"'));
 const ids=[...p.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,keyOf(d));
 }
});
