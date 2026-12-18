import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {applyIgorreEtb,FILE,PHOTO} from '../scripts/igorre-etb.mjs';

test('Igorre ETB: añade la guía a su ficha sin cambiar el resto y preserva las fechas ajenas', () => {
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'cerca-igorre-'));
 try {
  fs.mkdirSync(path.join(root,path.dirname(FILE)),{recursive:true});
  fs.mkdirSync(path.join(root,path.dirname(PHOTO)),{recursive:true});
  const html='<html><head><link rel="canonical" href="https://antenistacerca.es/bizkaia/igorre/"></head><main><section id="tdt">Original</section><section class="ac-works" id="trabajos-reales"><article id="trabajo-ellipse-igorre">Trabajo anterior</article></section></main></html>';
  const loc=url=>'<url><loc>https://antenistacerca.es/'+url+'</loc><lastmod>2026-12-03</lastmod></url>';
  fs.writeFileSync(path.join(root,FILE),html);
  fs.copyFileSync('src'+PHOTO,path.join(root,PHOTO));
  fs.writeFileSync(path.join(root,'sitemap.xml'),'<urlset>'+loc('bizkaia/igorre/')+loc('bizkaia/bilbao/')+'</urlset>');
  assert(applyIgorreEtb(root));
  const result=fs.readFileSync(path.join(root,FILE),'utf8');
  assert.match(result,/id="etb-igorre"/);
  assert.match(result,/UHF 35; no es el número del mando ni garantiza la recepción/);
  assert.match(result,/calidad de modulación \(MER\) y errores \(BER\)/);
  assert.match(result,/href="#trabajo-ellipse-igorre"/);
  assert(result.indexOf('id="etb-igorre"')<result.indexOf('id="trabajos-reales"'));
  const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
  assert(sitemap.includes('bizkaia/igorre/</loc><lastmod>2026-12-18</lastmod>'));
  assert(sitemap.includes('bizkaia/bilbao/</loc><lastmod>2026-12-03</lastmod>'));
  assert.equal(applyIgorreEtb(root),false);
  assert.equal(fs.readFileSync(path.join(root,FILE),'utf8'),result);
 } finally {fs.rmSync(root,{recursive:true,force:true});}
});
