import assert from 'node:assert/strict';
class El{constructor(){this.value='';this.textContent='';this.dataset={};this.hidden=false;this.handlers={};this.attrs={};this.children=[];this.nodes=new Map()}addEventListener(k,v){this.handlers[k]=v}fire(k){this.handlers[k]?.()}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}focus(){}querySelector(k){if(!this.nodes.has(k))this.nodes.set(k,new El());return this.nodes.get(k)}append(el){this.children=this.children.filter(v=>v!==el);this.children.push(el)}}
const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new El());return nodes.get(k)},rows=[0,1,2,3].map(()=>new El()),groups=[0,1,2,3].map(()=>new El());
const keys=['used','remaining','overflow','count','pages'],visible=new Map(keys.map(k=>[k,Object.assign(new El(),{textContent:"0"})])),boundary=get('[data-boundary]');
// The SVG capacity line precedes the visible receipt elements in actual markup.
// Generic attribute lookup returns that line when its mutable dataset collides.
function query(s){const scoped=/^\.receipts strong\[data-(used|remaining|overflow|count|pages)\]$/.exec(s),plain=/^\[data-(used|remaining|overflow|count|pages)\]$/.exec(s);if(scoped)return visible.get(scoped[1]);if(plain)return Object.hasOwn(boundary.dataset,plain[1])?boundary:visible.get(plain[1]);return get(s)}
globalThis.document={querySelector:query,querySelectorAll:s=>s==='[data-row]'?rows:groups,addEventListener(){}};
globalThis.location={search:'?volume=salt'};await import(process.argv[2]||'../src/app.mjs');
const receipt=()=>keys.map(k=>visible.get(k).textContent),input=(k,v)=>{get(k).value=String(v);get(k).fire('input')},click=k=>get('[data-'+k+']').fire('click');
function check(expected,exceeded){assert.deepEqual(receipt(),expected);assert.equal(boundary.dataset.exceeded,String(exceeded));assert.equal(boundary.textContent,'');assert.equal(Object.hasOwn(boundary.dataset,'overflow'),false)}
assert.equal(get('#volume').value,'salt');assert.deepEqual(receipt(),['106','74','0','2','360']);
input('#volume','evening');click('add');check(['182','0','2','3','632'],true);assert.match(get('[data-summary]').textContent,/exceeded by 2 units/);
click('earlier');assert.deepEqual(get('[data-list]').children,[rows[0],rows[3],rows[1]]);check(['182','0','2','3','632'],true);
input('#capacity',240);check(['182','58','0','3','632'],false);
input('#capacity',80);check(['182','0','102','3','632'],true);assert.match(get('[data-summary]').textContent,/exceeded by 102 units/);
click('reset');check(['106','74','0','2','360'],false);input('#volume','salt');click('add');input('#volume','evening');click('add');check(['220','0','40','4','744'],true);assert.equal(groups[3].dataset.active,'true');
click('earlier');assert.deepEqual(get('[data-list]').children,[rows[0],rows[1],rows[3],rows[2]]);assert.ok(Math.abs(Number(groups[3].querySelector('rect').attrs.width)-76*600/220)<1e-8);input('#capacity',240);check(['220','20','0','4','744'],false);assert.equal(groups[3].querySelector('rect').attrs.width,'190');
for(const id of ['still','interval','salt','evening']){input('#volume',id);click('remove')}check(['0','240','0','0','0'],false);assert.match(get('[data-summary]').textContent,/Empty shelf/);click('reset');check(['106','74','0','2','360'],false);assert.equal(get('#capacity').value,'180');assert.equal(groups[2].dataset.active,'false');console.log('PASS actual app synthetic DOM: independently visible receipts, SVG boundary isolation, overflow 2/102/40, add/remove/order/geometry/empty/reset.');
