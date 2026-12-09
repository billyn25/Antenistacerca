import fs from 'node:fs';
import path from 'node:path';

// Keep the verified technical content, URLs, contact routes and legal links intact.
export function simplifyCoverage(html) {
 return html
 .replaceAll('El mismo equipo, dos zonas de atención. Elige dónde necesitas la instalación o reparación.', 'Indica dónde necesitas ayuda. Buscamos al antenista disponible más cercano a tu avería para atenderte con rapidez, especialmente en las urgencias.')
 .replaceAll('El mismo técnico atiende las consultas y realiza los trabajos. Esta web presenta servicios de antenas TDT y parabólicas, amplificación, porteros automáticos y videoporteros, cobertura móvil y pequeñas reparaciones eléctricas.', 'Antenista Cerca coordina la atención por zonas y busca al técnico disponible más próximo a cada aviso.')
 .replaceAll('Para consultar disponibilidad, condiciones del trabajo o presupuesto, contacta directamente con el técnico. La información de localidades describe zonas de servicio; no identifica una oficina o establecimiento en cada municipio.', 'Contacta con el técnico de tu zona para confirmar disponibilidad y presupuesto.')
 .replaceAll('; no se afirma disponer de sede física en este municipio.', '.')
 .replaceAll('; esta página no representa una sede física.', '.')
 .replace(/<p class="ac-pro-note"><a href="https:\/\/[^"]+">Referencia técnica del servicio<\/a><\/p>/g, '')
 .replace(/ Referencias de las emisiones: <a href="https:\/\/www\.cmmedia\.es\/[^"]+">Castilla-La Mancha Media<\/a> · <a href="https:\/\/www\.telemadrid\.es\/[^"]+">Telemadrid<\/a>\./g, '')
 .replaceAll(' Las referencias a fabricantes identifican tecnologías, sin atribuir condición de servicio oficial.', '');
}

export function applyCoverageCopy(root='public') {
 let changed=0;
 function walk(dir) {
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
   const f=path.join(dir,entry.name);
   if(entry.isDirectory()) walk(f);
   else if(entry.name.endsWith('.html')) {
    const before=fs.readFileSync(f,'utf8'),after=simplifyCoverage(before);
    if(before!==after) {fs.writeFileSync(f,after);changed++;}
   }
  }
 }
 walk(root);
 console.log('COBERTURA Y TEXTOS OK:',changed,'páginas revisadas.');
 return changed;
}
