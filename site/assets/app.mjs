import {VOLUMES,initial,select,capacity,add,remove,shift,metrics} from './model.mjs?v=992e1b4fd20c77f01b3d4418f12289a888410726927f0a8e5ae777a622673491';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const chosen=new URLSearchParams(location.search).get('volume');if(chosen)state=select(state,chosen);
 const input=$('#volume'),size=$('#capacity'),addButton=$('[data-add]'),removeButton=$('[data-remove]'),earlier=$('[data-earlier]'),later=$('[data-later]'),status=$('[data-status]'),rows=[...document.querySelectorAll('[data-row]')],groups=[...document.querySelectorAll('[data-spine]')],list=$('[data-list]');
 function render(){
  const m=metrics(state),index=state.order.indexOf(state.selected),scale=600/m.extent;
  input.value=state.selected;size.value=String(state.capacity);$('[data-capacity-value]').textContent=state.capacity+' u';
  addButton.disabled=index>=0;removeButton.disabled=index<0;earlier.disabled=index<=0;later.disabled=index<0||index===state.order.length-1;
  for(const [i,group] of groups.entries()){const v=VOLUMES[i],item=m.items.find(x=>x.id===v.id);group.dataset.active=String(!!item);group.dataset.selected=String(state.selected===v.id);if(item){group.setAttribute('transform','translate('+(20+item.start*scale)+' 0)');group.querySelector('rect').setAttribute('width',String(v.width*scale));group.querySelector('text').setAttribute('x',String(v.width*scale/2))}}
  const cap=20+state.capacity*scale;$('[data-boundary]').setAttribute('x1',String(cap));$('[data-boundary]').setAttribute('x2',String(cap));$('[data-shelf]').setAttribute('width',String(state.capacity*scale));$('[data-boundary]').dataset.exceeded=String(m.overflow>0);
  for(const [i,row] of rows.entries()){const v=VOLUMES[i],item=m.items.find(x=>x.id===v.id);row.hidden=!item;row.dataset.selected=String(state.selected===v.id);if(item)row.querySelector('[data-number]').textContent=String(state.order.indexOf(v.id)+1).padStart(2,'0')}
  for(const id of state.order)list.append(rows[VOLUMES.findIndex(v=>v.id===id)]);
  for(const [key,value] of Object.entries({used:m.used,remaining:m.remaining,overflow:m.overflow,pages:m.pages,count:m.count}))$('.receipts strong[data-'+key+']').textContent=String(value);
  $('[data-summary]').textContent=m.count===0?'Empty shelf. Choose a volume and add it.':m.overflow?'Capacity exceeded by '+m.overflow+' units. Remove a volume or increase capacity.':'All '+m.count+' volumes fit with '+m.remaining+' units remaining.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 input.addEventListener('input',()=>update(select(state,input.value),'Volume selected.'));size.addEventListener('input',()=>update(capacity(state,Number(size.value)),'Shelf capacity changed.'));
 addButton.addEventListener('click',()=>update(add(state),'Selected volume added.'));removeButton.addEventListener('click',()=>update(remove(state),'Selected volume removed.'));
 earlier.addEventListener('click',()=>update(shift(state,-1),'Volume shifted earlier.'));later.addEventListener('click',()=>update(shift(state,1),'Volume shifted later.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original shelf restored.'));
 render();bench.hidden=false;
}
