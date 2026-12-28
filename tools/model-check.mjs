import assert from 'node:assert/strict';import {VOLUMES,initial,select,capacity,add,remove,shift,metrics} from '../src/model.mjs';
const ids=['still','interval','salt','evening'],width={still:42,interval:64,salt:38,evening:76},pages={still:136,interval:224,salt:112,evening:272};
function* sequences(order=[]){yield order;for(const id of ids)if(!order.includes(id))yield* sequences([...order,id])}
let cases=0;
for(const order of sequences())for(let cap=80;cap<=240;cap++)for(const selected of ids){
 const s={order,capacity:cap,selected},m=metrics(s);let start=0;for(const [i,id] of order.entries()){assert.equal(m.items[i].start,start);assert.equal(m.items[i].width,width[id]);start+=width[id]}assert.equal(m.used,start);assert.equal(m.pages,order.reduce((n,id)=>n+pages[id],0));assert.equal(m.count,order.length);assert.equal(m.remaining,cap>=start?cap-start:0);assert.equal(m.overflow,cap<start?start-cap:0);assert.equal(m.extent,Math.max(cap,start));
 const plus=add(s),minus=remove(s);assert.deepEqual(plus.order,order.includes(selected)?order:[...order,selected]);assert.deepEqual(minus.order,order.filter(x=>x!==selected));for(const delta of [-1,1]){const from=order.indexOf(selected),to=from+delta,expected=[...order];if(from>=0&&to>=0&&to<order.length)[expected[from],expected[to]]=[expected[to],expected[from]];assert.deepEqual(shift(s,delta).order,expected)}cases++}
assert.equal(capacity(initial(),-2).capacity,80);assert.equal(capacity(initial(),999).capacity,240);assert.equal(capacity(initial(),NaN).capacity,180);assert.equal(select(initial(),'invalid').selected,'still');assert.equal(VOLUMES.length,4);
console.log('PASS '+cases+' independent ordered subset × capacity × selected-volume cases, exact width/page/overflow/offset and transitions.');
