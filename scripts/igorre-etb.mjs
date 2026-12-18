import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {updateDates} from './real-works.mjs';

export const FILE='bizkaia/igorre/index.html';
export const PHOTO='/assets/trabajos/igorre-etb-antena-terrestre.webp';
// BOE-A-2025-6004, anexos I y IV: Igorre (INE 48094), Bizkaia Este, MAUT UHF 35.
// EITB: sintonización HD y actualización de las denominaciones digitales/terrestres, marzo de 2026.
// Televés: InfoTeleves 199, diferencia entre potencia recibida, calidad y errores.
const guide=`<section class="ac-works" id="etb-igorre"><div class="wrap"><h2>Cómo captar ETB por TDT en Igorre y qué hacer si se corta</h2><p>No empieces cambiando la antena. Comprueba si ETB ha desaparecido de la lista o si sigue sintonizada pero se pixela: son problemas distintos.</p>
<div class="ac-works-grid ac-works-single"><article class="ac-work-card"><a class="ac-work-photo" href="${PHOTO}" aria-label="Ampliar foto de la antena terrestre y la parabólica en Igorre"><img src="${PHOTO}" width="864" height="1536" loading="lazy" decoding="async" alt="Antena terrestre en la parte alta del mástil y parabólica más abajo, en un tejado de Igorre"></a><div class="ac-work-info"><h3>Usa la entrada de antena, no la de satélite</h3><p>En la foto, la antena de arriba recibe televisión terrestre; el plato de abajo corresponde al satélite. Para buscar ETB por TDT, selecciona «Antena», «Terrestre» o «DVB-T/T2» en el televisor y conecta el cable a la entrada TV/ANT IN. Que ambas antenas compartan mástil no significa que reciban los mismos canales.</p><p><a href="#trabajo-ellipse-igorre">Ver la instalación Televés Ellipse documentada en Igorre</a>.</p></div></article></div>
<h3>Primero, identifica qué falla</h3><ol>
<li><strong>ETB no aparece, pero el resto se ve bien:</strong> revisa la lista completa, no solo favoritos. Con la señal estable, haz una búsqueda digital terrestre en un televisor o receptor compatible con TDT HD. Como referencia de planificación, Igorre figura en Bizkaia Este y el múltiple autonómico se asigna al UHF 35; no es el número del mando ni garantiza la recepción en una vivienda. En una instalación colectiva que redistribuya o cambie frecuencias, confirma con el instalador el canal que llega a tu toma.</li>
<li><strong>ETB aparece, pero se congela o se pixela:</strong> no repitas la búsqueda cada vez que ocurra. Anota qué programas se cortan juntos, si también fallan los estatales y si pasa a determinadas horas o con lluvia o viento. Si el televisor muestra barras de nivel y calidad, mira si la calidad cae durante el fallo aunque el nivel parezca alto.</li>
<li><strong>Solo falla un televisor o una habitación:</strong> prueba otro cable corto de antena y, si puedes, el mismo televisor en otra toma. Si también falla en varias viviendas del mismo portal, avisa al administrador para revisar la antena colectiva, la cabecera y el reparto.</li>
</ol>
<h3>Qué medir antes de mover la antena o añadir un amplificador</h3><p>En Igorre, la recepción en un bajo no tiene por qué comportarse igual que en un tejado despejado. El técnico puede comparar el múltiple autonómico a la salida de antena y en la toma que falla, midiendo nivel, calidad de modulación (MER) y errores (BER). Si la calidad ya sale baja de antena, conviene valorar posición, orientación e interferencias; si se degrada después, revisar conectores, cableado, reparto y amplificación. Subir la ganancia no corrige una señal que ya llega con errores y puede saturar el equipo. No subas al tejado ni ajustes la cabecera comunitaria por tu cuenta.</p>
<p><strong>Para explicar la avería:</strong> indica tu zona de Igorre, qué canales fallan y si ocurre en una toma, en todas o también a los vecinos. <a href="#tdt">Ver instalación y reparación de TDT</a>.</p>
</div></section>`;

export function applyIgorreEtb(root='public'){
 const file=path.join(root,FILE);
 const html=fs.readFileSync(file,'utf8');
 if(html.includes('id="etb-igorre"'))return false;
 const work=/\<section\b[^>]*\bid="trabajos-reales"[^>]*>/;
 assert(work.test(html),'Igorre no tiene la sección de trabajos');
 assert(html.includes('id="tdt"')&&html.includes('id="trabajo-ellipse-igorre"'),'Faltan anclas de la ficha Igorre');
 assert(fs.statSync(path.join(root,PHOTO.slice(1))).size>0,'Falta foto de Igorre');
 const next=html.replace(work,tag=>guide+tag);
 assert.equal(next.replace(guide,''),html);
 fs.writeFileSync(file,next);
 updateDates(root,[FILE],'2026-12-18');
 return true;
}
