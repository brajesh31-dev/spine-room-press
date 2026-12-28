export const VOLUMES=Object.freeze([{id:'still',title:'Still, the window',width:42,pages:136},{id:'interval',title:'The longer interval',width:64,pages:224},{id:'salt',title:'Salt on the margin',width:38,pages:112},{id:'evening',title:'An evening of paper',width:76,pages:272}].map(Object.freeze));
const valid=id=>VOLUMES.some(v=>v.id===id);
export function initial(){return {order:['still','interval'],selected:'still',capacity:180}}
export function select(s,id){return valid(id)?{...s,selected:id}:s}
export function capacity(s,value){return {...s,capacity:Number.isFinite(value)?Math.max(80,Math.min(240,Math.round(value))):180}}
export function add(s){return valid(s.selected)&&!s.order.includes(s.selected)?{...s,order:[...s.order,s.selected]}:s}
export function remove(s){return s.order.includes(s.selected)?{...s,order:s.order.filter(id=>id!==s.selected)}:s}
export function shift(s,delta){const i=s.order.indexOf(s.selected),j=i+delta;if(i<0||![-1,1].includes(delta)||j<0||j>=s.order.length)return s;const order=[...s.order];[order[i],order[j]]=[order[j],order[i]];return {...s,order}}
export function metrics(s){let used=0,pages=0;const items=s.order.map(id=>{const v=VOLUMES.find(x=>x.id===id);const start=used;used+=v.width;pages+=v.pages;return {...v,start}});return {items,used,pages,count:items.length,remaining:Math.max(0,s.capacity-used),overflow:Math.max(0,used-s.capacity),extent:Math.max(s.capacity,used)}}
