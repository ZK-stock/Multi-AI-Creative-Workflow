/* Semua akses localStorage lewat sini. */
const Store={
 keys:['history','projects','settings','favorites','drafts','stats'],
 get(k,fallback){try{const v=JSON.parse(localStorage.getItem('zkas.'+k));return v??fallback}catch{return fallback}},
 set(k,v){try{localStorage.setItem('zkas.'+k,JSON.stringify(v));return true}catch{return false}},
 settings(){return{lang:'Indonesia',ratio:'9:16',brand:'ZK Creative',...this.get('settings',{})}},
 record(entry){
  const h=this.get('history',[]);h.unshift(entry);this.set('history',h.slice(0,50));
  const s=this.get('stats',{total:0,modules:{}});s.total++;s.modules[entry.module]=(s.modules[entry.module]||0)+1;this.set('stats',s);
 },
 export(){return JSON.stringify(Object.fromEntries(this.keys.map(k=>[k,this.get(k,null)])),null,1)},
 import(text){
  const d=JSON.parse(text),list=['history','projects','favorites'];
  if(!d||typeof d!=='object'||!this.keys.some(k=>d[k]))throw new Error('format');
  if(list.some(k=>d[k]&&!Array.isArray(d[k])))throw new Error('format');
  this.keys.forEach(k=>{if(d[k])this.set(k,d[k])});
 },
 clear(){this.keys.forEach(k=>{try{localStorage.removeItem('zkas.'+k)}catch{}})}
};
