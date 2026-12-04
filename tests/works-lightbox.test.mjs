import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('gallery modal supports close, arrow navigation, backdrop, native Escape and restores focus',()=>{
 const nodes={};
 const element=()=>({events:{},style:{},setAttribute(){},addEventListener(k,fn){this.events[k]=fn},focus(){this.focused=true},removeAttribute(k){delete this[k]},classList:{contains(){return false}}});
 for(const cls of ['image','caption','count','close','prev','next'])nodes['.ac-gallery-'+cls]=element();
 class Dialog {constructor(){Object.assign(this,element())}querySelector(k){return nodes[k]}showModal(){this.open=true}close(){this.open=false;this.events.close()}}
 const links=['Igorre','Elgoibar'].map((place,i)=>Object.assign(element(),{href:'https://example.com/'+i+'.webp',querySelector(){return {alt:place}},closest(){return {querySelector(){return {textContent:place}}}}}));
 const body=element();body.append=d=>{body.dialog=d};
 const document={querySelectorAll:()=>links,createElement:()=>new Dialog(),body};
 vm.runInNewContext(fs.readFileSync('src/assets/trabajos-lightbox-v1.js','utf8'),{document,HTMLDialogElement:Dialog});
 let stopped=false;links[0].events.click({button:0,preventDefault(){stopped=true}});
 assert(stopped&&body.dialog.open&&nodes['.ac-gallery-close'].focused);
 assert.equal(nodes['.ac-gallery-caption'].textContent,'Igorre');assert.equal(nodes['.ac-gallery-count'].textContent,'1 / 2');
 nodes['.ac-gallery-next'].events.click();assert.equal(nodes['.ac-gallery-caption'].textContent,'Elgoibar');
 body.dialog.events.keydown({key:'ArrowLeft',preventDefault(){}});assert.equal(nodes['.ac-gallery-caption'].textContent,'Igorre');
 nodes['.ac-gallery-close'].events.click();assert(!body.dialog.open&&links[0].focused);
 links[1].events.click({button:0,preventDefault(){}});body.dialog.events.click({target:body.dialog});assert(!body.dialog.open&&links[1].focused);
});
