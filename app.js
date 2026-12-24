const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const view=$('#view');
let current=null,timer=null,toastTimer=null;

function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),3200)}
async function copy(text){
 try{await navigator.clipboard.writeText(text);return true}catch{
  const a=document.createElement('textarea');a.value=text;document.body.append(a);a.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}
}
const copyMsg=async(text,msg='Tersalin ke clipboard')=>toast(await copy(text)?msg:'Gagal menyalin. Tekan lama teksnya lalu salin manual.');
function download(name,text,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const modOf=id=>MODULES.find(m=>m.id===id);
const flowOf=(m,id)=>m.flows.find(f=>f.id===id);
const plain=blocks=>blocks.filter(b=>!b.master).map(b=>`## ${b.title}\n${b.text}`).join('\n\n');
const favs=()=>Store.get('favorites',[]);

function nav(active){
 const item=(href,key,ic,label,color)=>`<a href="${href}" class="${active===key?'active':''}" style="--c:${color||'var(--accent)'}">${icon(ic)}<span>${label}</span></a>`;
 $('#nav').innerHTML=item('#/','home','home','Dashboard')+MODULES.map(m=>item(`#/m/${m.id}`,m.id,m.icon,m.name,m.color)).join('')+'<hr style="border-color:var(--line)">'+item('#/history','history','history','Riwayat')+item('#/saved','saved','saved','Proyek tersimpan')+item('#/favorites','favorites','fav','Favorit')+item('#/settings','settings','settings','Pengaturan');
}

const moduleCard=m=>`<a class="card" href="#/m/${m.id}" style="--c:${m.color}">${icon(m.icon)}<h3>${m.name}</h3><p>${m.desc}</p><p style="margin-top:8px">${m.flows.length} workflow</p></a>`;

function dashboard(){
 const s=Store.get('stats',{total:0,modules:{}}),h=Store.get('history',[]),p=Store.get('projects',[]);
 const top=Object.entries(s.modules).sort((a,b)=>b[1]-a[1])[0];
 view.innerHTML=`<h1>ZK Creative AI Studio</h1><p class="muted">One Studio, Unlimited Creativity.</p>
 <div class="stats"><div><b>${+s.total||0}</b><span>Total generate</span></div><div><b>${p.length}</b><span>Proyek tersimpan</span></div><div><b>${favs().length}</b><span>Workflow favorit</span></div><div><b>${top?+top[1]:0}</b><span>${top&&modOf(top[0])?'Terbanyak: '+modOf(top[0]).name:'Belum ada aktivitas'}</span></div></div>
 <label>Cari modul atau workflow<input id="search" type="search" placeholder="contoh: lego, keyword, caption"></label>
 <div id="results" class="grid"></div>
 <h2 style="margin-top:32px">Riwayat terakhir</h2>${h.length?h.slice(0,5).map(e=>itemRow(e,'history')).join(''):'<div class="empty">Belum ada riwayat. Pilih modul di atas dan tekan Generate.</div>'}`;
 const draw=q=>{
  q=q.trim().toLowerCase();
  if(!q){$('#results').innerHTML=MODULES.map(moduleCard).join('');return}
  const hits=MODULES.flatMap(m=>m.flows.filter(f=>`${m.name} ${m.desc} ${f.name}`.toLowerCase().includes(q)).map(f=>`<a class="card" href="#/m/${m.id}/${f.id}" style="--c:${m.color}">${icon(m.icon)}<h3>${f.name}</h3><p>${m.name}</p></a>`));
  $('#results').innerHTML=hits.join('')||'<div class="empty">Tidak ada yang cocok.</div>';
 };
 $('#search').oninput=e=>draw(e.target.value);draw('');
}

function itemRow(e,kind){
 const m=modOf(e.module),f=m&&flowOf(m,e.flow);if(!f)return'';
 return`<div class="list-item" data-id="${esc(e.id)}" data-kind="${kind}"><div><b>${esc(e.fields.idea)}</b><br><span class="muted">${f.name} · ${esc(new Date(e.at).toLocaleString('id-ID'))}</span></div><div class="actions"><button class="btn" data-act="open">Buka</button><button class="btn" data-act="copyItem">Copy</button><button class="btn danger" data-act="delete">Hapus</button></div></div>`;
}

function listPage(kind,title,empty){
 const list=Store.get(kind,[]);
 view.innerHTML=`<h1>${title}</h1>${list.length?`<div class="actions"><button class="btn danger" data-act="clearList" data-kind="${kind}">Hapus semua</button></div>`+list.map(e=>itemRow(e,kind)).join(''):`<div class="empty">${empty}</div>`}`;
}

function favPage(){
 const cards=favs().map(k=>{const[a,b]=String(k).split('/'),m=modOf(a),f=m&&flowOf(m,b);return f?`<a class="card" href="#/m/${a}/${b}" style="--c:${m.color}">${icon(m.icon)}<h3>${f.name}</h3><p>${m.name}</p></a>`:''}).join('');
 view.innerHTML=`<h1>Favorit</h1>${cards?`<div class="grid">${cards}</div>`:'<div class="empty">Tekan tombol bintang pada sebuah workflow untuk menambahkannya.</div>'}`;
}

function settingsPage(){
 const s=Store.settings();
 view.innerHTML=`<h1>Pengaturan</h1><div class="panel" style="max-width:520px">
 <label>Nama brand (dipakai di hashtag)<input id="sBrand" value="${esc(s.brand)}"></label>
 <label>Bahasa default<select id="sLang">${opts(['Indonesia','English'],s.lang)}</select></label>
 <label>Rasio default<select id="sRatio">${opts(RATIOS,s.ratio)}</select></label>
 <div class="actions"><button class="btn primary" data-act="saveSettings">Simpan pengaturan</button></div>
 <h3>Cadangan data</h3><p class="muted">Data tersimpan hanya di browser ini. Ekspor berkala agar tidak hilang.</p>
 <div class="actions"><button class="btn" data-act="export">Ekspor JSON</button><label class="btn" style="margin:0">Impor JSON<input id="imp" type="file" accept=".json,application/json" hidden></label><button class="btn danger" data-act="wipe">Hapus semua data</button></div></div>`;
 $('#imp').onchange=async e=>{try{Store.import(await e.target.files[0].text());toast('Data berhasil diimpor');settingsPage()}catch{toast('File tidak valid')}};
}

const opts=(list,sel)=>list.map(o=>`<option${o===sel?' selected':''}>${esc(o)}</option>`).join('');

function studio(mod,flow){
 const key=`${mod.id}/${flow.id}`,s=Store.settings(),video=mod.type==='video';
 const d={idea:'',style:mod.styles[0],ratio:s.ratio,scenes:video?5:4,lang:s.lang,character:['video','story'].includes(mod.type)?(mod.id==='dracin'?'Pewaris tersembunyi':'Wanita muda'):'Tanpa karakter',character2:'Tanpa karakter',charName:'',charDesc:'',duration:30,extra:'',filename:'',...Store.get('drafts',{})[key]};
 const timed=['video','voice','social','story'].includes(mod.type)||flow.type==='clip';
 const isFav=favs().includes(key),chars=Object.keys(CHARACTERS);
 view.innerHTML=`<div style="--c:${mod.color}"><h1>${mod.name}</h1><p class="muted">${mod.desc}</p>
 <nav class="tabs">${mod.flows.map(f=>`<a href="#/m/${mod.id}/${f.id}" class="${f===flow?'active':''}">${f.name}</a>`).join('')}</nav>
 <div class="studio"><form id="form" class="panel">
  <div style="display:flex;justify-content:space-between;gap:8px"><h2>${flow.name}</h2><button type="button" class="btn" data-act="fav" aria-pressed="${isFav}" aria-label="Favorit">${isFav?'★':'☆'}</button></div>
  <ol class="flow">${flow.steps.map(x=>`<li>${x}</li>`).join('')}</ol>
  <label>Judul atau ide<textarea name="idea" rows="3" required maxlength="600" placeholder="contoh: gadis penjual bunga ternyata pewaris perusahaan">${esc(d.idea)}</textarea></label>
  <div class="row"><label>Gaya visual<select name="style">${opts(mod.styles,d.style)}</select></label><label>Rasio<select name="ratio">${opts(RATIOS,d.ratio)}</select></label>
  <label>Jumlah scene<input name="scenes" type="number" min="1" max="20" value="${esc(d.scenes)}"></label><label>Bahasa<select name="lang">${opts(['Indonesia','English'],d.lang)}</select></label>
  <label>Karakter utama<select name="character">${opts(chars,d.character)}</select></label><label>Karakter kedua<select name="character2">${opts(chars,d.character2)}</select></label></div>
  <label>Nama karakter (opsional)<input name="charName" value="${esc(d.charName)}"></label>
  <label>Ciri karakter sendiri (opsional, menggantikan pilihan utama)<textarea name="charDesc" rows="2">${esc(d.charDesc)}</textarea></label>
  ${timed?`<label>Durasi total (detik)<select name="duration">${opts(['15','30','45','60','90','120','180'],String(d.duration))}</select></label>`:''}
  ${mod.type==='stock'?`<label>Keyword tambahan (pisahkan koma)<input name="extra" value="${esc(d.extra)}"></label><label>Nama file (untuk CSV)<input name="filename" value="${esc(d.filename)}" placeholder="file001.jpg"></label>`:''}
  <div class="actions"><button class="btn primary" type="submit">Generate</button><button type="button" class="btn" data-act="reset">Kosongkan</button></div>
  <p class="muted" style="font-size:.8rem">Draft tersimpan otomatis. Hasil dibuat dari template di perangkat Anda; pakai Master prompt untuk penulisan yang lebih kaya.</p>
 </form><section id="out" aria-live="polite"></section></div></div>`;
 current={mod,flow,key,variant:0,fields:null,blocks:null};
 const form=$('#form');
 const saveDraft=()=>{const all=Store.get('drafts',{});all[key]=Object.fromEntries(new FormData(form));Store.set('drafts',all)};
 form.oninput=saveDraft;
 form.onsubmit=e=>{e.preventDefault();saveDraft();run(0)};
 renderOut();
}

function run(variant){
 const form=$('#form');if(!form.reportValidity())return;
 const fields=Object.fromEntries(new FormData(form));
 if(!fields.idea.trim()){toast('Isi judul atau ide dulu');return}
 const job=current;job.variant=variant;job.fields=fields;
 $('#out').innerHTML='<div class="loader" role="status" aria-label="Sedang membuat"><i></i><i></i><i></i><i></i></div>';
 clearTimeout(timer);
 timer=setTimeout(()=>{
  if(current!==job)return;
  job.blocks=generate(job.mod,job.flow,fields,variant);
  Store.record(entry(job));renderOut();
  if(innerWidth<=1100)$('#out').scrollIntoView({behavior:'smooth'});
 },550);
}
const entry=j=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),at:Date.now(),module:j.mod.id,flow:j.flow.id,fields:j.fields,variant:j.variant,blocks:j.blocks});

function renderOut(){
 const b=current.blocks,out=$('#out');
 if(!b){out.innerHTML='<div class="empty">Isi ide di formulir, lalu tekan Generate. Hasil muncul di sini.</div>';return}
 const hasCsv=b.some(x=>x.title.startsWith('CSV'));
 out.innerHTML=`<div class="actions"><button class="btn primary" data-act="copyAll">Copy</button><button class="btn" data-act="copyPrompt">Copy Prompt</button><button class="btn" data-act="regen">Regenerate</button><button class="btn" data-act="save">Save Project</button><button class="btn" data-act="txt">Unduh .txt</button>${hasCsv?'<button class="btn" data-act="csv">Unduh CSV</button>':''}</div>
 <div class="actions">${PLATFORMS.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener noreferrer" data-act="platform">Open ${n}</a>`).join('')}</div>
 <p class="muted" style="font-size:.8rem">Tombol Open menyalin Master prompt lalu membuka situsnya. Tempel (paste) di sana.</p>
 ${b.map((x,i)=>`<details class="block"${x.master?'':' open'}><summary><span>${esc(x.title)}</span><button type="button" class="btn" data-act="copyBlock" data-i="${i}">Copy</button></summary><pre>${esc(x.text)}</pre></details>`).join('')}`;
}

view.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const act=el.dataset.act,master=()=>current.blocks.find(b=>b.master).text;
 const row=el.closest('.list-item'),kind=row?.dataset.kind;
 const item=()=>Store.get(kind,[]).find(x=>x.id===row.dataset.id);
 if(act==='copyBlock'){e.preventDefault();copyMsg(current.blocks[el.dataset.i].text)}
 else if(act==='copyAll')copyMsg(plain(current.blocks),'Seluruh hasil tersalin');
 else if(act==='copyPrompt')copyMsg(master(),'Master prompt tersalin');
 else if(act==='platform')copyMsg(master(),'Master prompt tersalin, tempel di platform');
 else if(act==='regen')run(current.variant+1);
 else if(act==='save'){const p=Store.get('projects',[]);p.unshift(entry(current));toast(Store.set('projects',p)?'Proyek disimpan':'Penyimpanan penuh atau diblokir')}
 else if(act==='txt')download(`zk-${current.flow.id}.txt`,plain(current.blocks));
 else if(act==='csv')download(`zk-${current.flow.id}.csv`,current.blocks.find(x=>x.title.startsWith('CSV')).text,'text/csv');
 else if(act==='fav'){const f=favs(),on=!f.includes(current.key);Store.set('favorites',on?[...f,current.key]:f.filter(x=>x!==current.key));el.textContent=on?'★':'☆';el.setAttribute('aria-pressed',on)}
 else if(act==='reset'){const all=Store.get('drafts',{});delete all[current.key];Store.set('drafts',all);studio(current.mod,current.flow)}
 else if(act==='open'){
  const x=item();if(!x)return;
  const target=`#/m/${x.module}/${x.flow}`;pending=x;
  if(location.hash===target)route();else location.hash=target;
 }
 else if(act==='copyItem'){const x=item();if(x)copyMsg(plain(x.blocks))}
 else if(act==='delete'){if(confirm('Hapus item ini?')){Store.set(kind,Store.get(kind,[]).filter(x=>x.id!==row.dataset.id));route()}}
 else if(act==='clearList'){if(confirm('Hapus semua item di daftar ini?')){Store.set(el.dataset.kind,[]);route()}}
 else if(act==='saveSettings'){Store.set('settings',{brand:$('#sBrand').value.trim()||'ZK Creative',lang:$('#sLang').value,ratio:$('#sRatio').value});toast('Pengaturan disimpan')}
 else if(act==='export')download('zk-ai-studio-backup.json',Store.export(),'application/json');
 else if(act==='wipe'){if(confirm('Hapus seluruh data studio di browser ini?')){Store.clear();settingsPage();toast('Semua data dihapus')}}
});

let pending=null;
function menu(open){document.body.classList.toggle('menu',open);$('#menuBtn').setAttribute('aria-expanded',open)}
$('#menuBtn').onclick=()=>menu(!document.body.classList.contains('menu'));
$('#scrim').onclick=()=>menu(false);
$('#sidebar').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

function route(){
 clearTimeout(timer);current=null;
 const[,page,a,b]=location.hash.split('/'),mod=page==='m'&&modOf(a);
 nav(mod?mod.id:page||'home');
 if(mod){
  const flow=flowOf(mod,b)||mod.flows[0];studio(mod,flow);
  if(pending&&pending.module===mod.id&&pending.flow===flow.id){
   const p=pending;Object.entries(p.fields).forEach(([k,v])=>{const el=$('#form').elements[k];if(el)el.value=v});
   Object.assign(current,{fields:p.fields,blocks:p.blocks,variant:p.variant});renderOut();
  }
 }
 else if(page==='history')listPage('history','Riwayat','Belum ada riwayat.');
 else if(page==='saved')listPage('projects','Proyek tersimpan','Belum ada proyek. Tekan Save Project setelah generate.');
 else if(page==='favorites')favPage();
 else if(page==='settings')settingsPage();
 else dashboard();
 pending=null;scrollTo(0,0);
}
addEventListener('hashchange',route);route();
