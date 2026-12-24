/* Generator berbasis template: deterministik per (input, variant). Mengembalikan [{title,text}]. */
const CAMERAS=['slow push-in','static locked-off frame','gentle handheld follow','lateral tracking shot','low-angle tilt up','slow orbit 45 degrees','crane down','rack focus from foreground to face','slow pull-back reveal','over-the-shoulder dolly'];
const SHOTS=['wide establishing shot','medium shot','close-up','over-the-shoulder shot','low-angle medium shot','extreme close-up insert'];
const LIGHTS=['soft golden hour key light, warm rim light, gentle fill','cool moonlight key, practical warm lamps, deep shadows','bright diffused daylight, low contrast','dramatic side key at 45 degrees, strong chiaroscuro','overcast soft light, muted color','neon magenta and cyan accents, glossy reflections'];
const NEG='different face, changing outfit, changing hairstyle, extra fingers, extra limbs, deformed hands, warped anatomy, duplicate character, flicker, morphing, text, subtitles, watermark, logo, low resolution, blurry';
const pick=(a,i)=>a[((i%a.length)+a.length)%a.length];
const clean=s=>String(s||'').trim().replace(/\s+/g,' ');
const titleCase=s=>s.replace(/(^|\s)\S/g,c=>c.toUpperCase());
const clip=(s,n)=>{if(s.length<=n)return s;const c=s.slice(0,n+1);return c.slice(0,c.lastIndexOf(' ')>0?c.lastIndexOf(' '):n).replace(/[,.:;-]+$/,'')};

function context(mod,flow,f,variant){
 const en=f.lang==='English',idea=clean(f.idea),n=Math.max(1,Math.min(20,+f.scenes||4));
 const cast=[];
 const main=clean(f.charDesc)||CHARACTERS[f.character]||'';
 if(main)cast.push({name:clean(f.charName)||(en?'Main character':'Tokoh utama'),look:main});
 if(f.character2&&f.character2!=='Tanpa karakter')cast.push({name:(en?'Second character':'Tokoh kedua'),look:CHARACTERS[f.character2]});
 if(f.extraCharacters){f.extraCharacters.split(/\r?\n/).map(line=>line.trim()).filter(Boolean).forEach((line,i)=>{const cut=line.indexOf(':');const name=cut>0?line.slice(0,cut).trim():`Karakter tambahan ${i+1}`;const look=cut>0?line.slice(cut+1).trim():line;if(name&&look)cast.push({name,look})})}
 const lock=cast.length?cast.map(c=>`${c.name}: ${c.look}`).join(' | '):'';
 return{mod,flow,f,en,idea,n,cast,lock,variant,style:f.style,ratio:f.ratio,dur:+f.duration||30,t:(id,e)=>en?e:id};
}

/* Sebar beat cerita ke n scene; scene berlebih mendapat ukuran shot lanjutan. */
function scenesOf(c){
 const beats=BEATS[c.flow.type&&BEATS[c.flow.type]?c.flow.type:c.mod.beats]||BEATS.cinema;
 return Array.from({length:c.n},(_,i)=>{
  const bi=c.n===1?0:c.n<=beats.length?Math.round(i*(beats.length-1)/(c.n-1)):Math.floor(i*beats.length/c.n);
  const first=i===0||bi!==(c.n<=beats.length?-1:Math.floor((i-1)*beats.length/c.n));
  return{no:i+1,beat:beats[bi],first,shot:pick(SHOTS,i+c.variant),camera:pick(CAMERAS,i+c.variant*3),light:pick(LIGHTS,Math.floor(i/3)+c.variant),
   speaker:c.cast.length?c.cast[i%c.cast.length].name:c.t('Narator','Narrator')};
 });
}

function video(c){
 const{t,idea,style,ratio,lock,cast}=c,sc=scenesOf(c),sec=Math.round(c.dur/c.n*10)/10;
 const title=titleCase(clip(idea,60));
 const who=cast.length?cast.map(x=>x.name).join(t(' dan ',' and ')):t('dunia cerita','the story world');
 const look=lock?` Characters (keep identical): ${lock}.`:'';
 const line=s=>s.first?t(s.beat[3],s.beat[4]):t('(tanpa dialog, reaksi wajah)','(no dialogue, facial reaction)');
 const action=s=>s.first?s.beat[1]:`continuation of the moment: ${s.beat[1]}, shown as a reaction and new detail`;
 const each=fn=>sc.map(fn).join('\n\n');
 return[
  {title:'1. '+t('Judul','Title'),text:title},
  {title:'2. '+t('Sinopsis','Synopsis'),text:t(`Cerita tentang ${idea}. Mengikuti ${who} dalam ${c.n} scene: ${sc.filter(s=>s.first).map(s=>s.beat[2]).join('; ')}.`,`A story about ${idea}. It follows ${who} across ${c.n} scene(s): ${sc.filter(s=>s.first).map(s=>s.beat[1]).join('; ')}.`)},
  {title:'3. '+t('Profil karakter','Character profiles'),text:cast.length?cast.map((x,i)=>`${x.name}\n- ${t('Penampilan','Appearance')}: ${x.look}\n- ${t('Peran','Role')}: ${i?t('pendamping / penantang','companion / challenger'):t('penggerak cerita','drives the story')}\n- ${t('Ciri yang dikunci','Locked traits')}: ${t('wajah, rambut, pakaian, aksesori, proporsi','face, hair, outfit, accessories, proportions')}`).join('\n\n'):t('Tanpa karakter. Fokus pada objek dan lingkungan.','No characters. Focus on objects and environment.')},
  {title:'4. Character reference prompt',text:cast.length?cast.map(x=>`Character reference sheet of ${x.look}. ${style} style. Full body front, side, back and three-quarter views, 4 facial expressions, plain light grey background, even studio light, consistent proportions. No text. Aspect ratio 16:9.`).join('\n\n'):'-'},
  {title:'5. Storyboard',text:each(s=>`Scene ${s.no} (${sec}s) - ${s.beat[0]}\n${s.shot}: ${s.first?t(s.beat[2],s.beat[1]):t('lanjutan: reaksi dan detail baru','continuation: reaction and new detail')}`)},
  {title:'6. '+t('Prompt gambar per scene','Image prompt per scene'),text:each(s=>`SCENE ${s.no}: ${style} style, ${s.shot}. Story: ${idea}. Action: ${action(s)}.${look} Lighting: ${s.light}. Aspect ratio ${ratio}. No text, no watermark.`)},
  {title:'7. '+t('Prompt video per scene','Video prompt per scene'),text:each(s=>`SCENE ${s.no} (${sec} seconds, ${ratio}): Animate the scene ${s.no} image. ${action(s)}. Camera: ${s.camera}. ${c.flow.rule}${look} Keep the same ${style} look, colors and environment as previous scenes.`)},
  {title:'8. Camera movement',text:sc.map(s=>`Scene ${s.no}: ${s.shot} + ${s.camera}`).join('\n')},
  {title:'9. Lighting',text:sc.map(s=>`Scene ${s.no}: ${s.light}`).join('\n')},
  {title:'10. '+t('Dialog','Dialogue'),text:sc.map(s=>`Scene ${s.no} - ${s.speaker}: "${line(s)}"`).join('\n')},
  {title:'11. Voice-over',text:sc.map(s=>`Scene ${s.no}: ${s.first?t(`Di momen ini, ${s.beat[2]}.`,`In this moment, ${s.beat[1]}.`):t('(jeda, biarkan gambar bercerita)','(pause, let the picture speak)')}`).join('\n')},
  {title:'12. Sound effects',text:sc.map(s=>`Scene ${s.no}: ${pick(['room tone and soft footsteps','wind and distant ambience','cloth movement and a low riser','a sharp accent hit, then silence','crowd murmur fading out'],s.no+c.variant)}; ${s.beat[0].toLowerCase()} mood`).join('\n')},
  {title:'13. Negative prompt',text:NEG}
 ].concat(sec>10?[{title:t('Catatan durasi','Duration note'),text:t(`Tiap scene ${sec} detik. Banyak generator video hanya membuat klip pendek; tambah jumlah scene atau sambung klip.`,`Each scene is ${sec}s. Many video generators only make short clips; add scenes or extend clips.`)}]:[]);
}

function image(c){
 const{t,idea,style,ratio,lock,flow}=c;
 const comps=['centered hero composition','rule of thirds with copy space on the right','top-down flat lay','low-angle heroic view','tight close-up with shallow depth of field','wide view with layered depth'];
 const out=Array.from({length:c.n},(_,i)=>({title:`Prompt ${i+1}`,text:`${style}: ${idea}. ${flow.rule}${lock&&flow.name!=='Background Generator'?` Character: ${lock}.`:''} Composition: ${pick(comps,i+c.variant)}. Lighting: ${pick(LIGHTS,i+c.variant)}. High detail, clean edges. Aspect ratio ${ratio}.`}));
 out.push({title:'Negative prompt',text:flow.name==='Background Generator'?'people, characters, text, watermark, logo, blurry, low resolution':NEG},
  {title:t('Cara pakai','How to use'),text:flow.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')});
 return out;
}

function voice(c){
 const{t,idea,style,flow}=c,per=Math.round(c.dur/c.n*10)/10,words=Math.max(3,Math.round(per*2.3));
 if(flow.type==='sfx')return[{title:'Sound effect prompts',text:Array.from({length:c.n},(_,i)=>`SFX ${i+1} (${per}s): ${pick(['ambient bed of the location','main action sound, close and detailed','short accent impact','transition whoosh','subtle foley of cloth and footsteps'],i+c.variant)} for "${idea}". Mood: ${style}. No music, no voice.`).join('\n\n')},{title:'Negative prompt',text:'music, speech, clipping, distortion, background hiss'}];
 const parts=[['Hook',t(`Pernah kepikiran soal ${idea}?`,`Ever thought about ${idea}?`)],[t('Masalah','Problem'),t('Banyak yang mulai dari bingung, lalu berhenti di tengah jalan.','Many start confused and give up halfway.')],[t('Titik balik','Turn'),t(`Padahal ${idea} bisa dimulai dari satu langkah kecil.`,`Yet ${idea} can start with one small step.`)],[t('Bukti','Proof'),t('Coba perhatikan bedanya setelah langkah pertama.','Notice the difference after the first step.')],[t('Penutup','Close'),t('Kalau ini kena buat kamu, simpan dan coba hari ini.','If this hit home, save it and try today.')]];
 const emo=['penasaran / curious','jujur / sincere','tegang / tense','lega / relieved','semangat / uplifting'];
 const speakers=flow.name==='Character Dialogue'?[c.cast[0]?.name||'A',c.cast[1]?.name||'B']:['Narator'];
 const sel=Array.from({length:c.n},(_,i)=>parts[c.n===1?0:Math.round(i*(parts.length-1)/(c.n-1))]);
 return[{title:t('Naskah','Script'),text:sel.map((p,i)=>`[${i+1}] ${p[0]} (${per}s, ±${words} ${t('kata','words')})\n${speakers[i%speakers.length]}: ${p[1]}`).join('\n\n')},
  {title:t('Arahan emosi','Emotion direction'),text:sel.map((p,i)=>`[${i+1}] ${pick(emo,i+c.variant)}, ${t('intensitas','intensity')} ${1+(i+c.variant)%5}/5, ${t('tempo','pace')} ${pick(['pelan/slow','sedang/medium','cepat/fast'],i+c.variant)}`).join('\n')},
  {title:'Voice direction prompt',text:`Voice: ${style}. Language: ${c.f.lang}. ${flow.rule} Total length about ${c.dur} seconds.`},
  {title:'Sound effects',text:sel.map((p,i)=>`[${i+1}] ${pick(['soft room tone','light whoosh','subtle pop accent','warm pad swell','quiet keyboard foley'],i+c.variant)}`).join('\n')}];
}

function story(c){
 const{t,idea,style,flow,cast}=c,hero=cast[0]?.name||t('Sang tokoh','The hero'),sc=scenesOf({...c,mod:{beats:'cinema'}});
 const base=[{title:t('Judul','Title'),text:titleCase(clip(idea,60))},{title:'Logline',text:t(`Saat ${idea}, ${hero} harus memilih antara rasa aman dan hal yang paling ia butuhkan. (${style})`,`When ${idea}, ${hero} must choose between safety and what they truly need. (${style})`)}];
 const who={title:t('Karakter','Characters'),text:(cast.length?cast:[{name:hero,look:'-'}]).map(x=>`${x.name}: ${x.look}`).join('\n')};
 const beat=s=>s.first?t(s.beat[2],s.beat[1]):t('pendalaman: reaksi dan akibat','deepening: reaction and consequence');
 let body;
 if(flow.name==='Script Writer')body={title:t('Naskah','Script'),text:sc.map(s=>`INT./EXT. ${t('LOKASI','LOCATION')} ${s.no} - ${t('HARI','DAY')}\n${beat(s)}.\n\n${s.speaker.toUpperCase()}\n${s.first?t(s.beat[3],s.beat[4]):'...'}\n\nCUT TO:`).join('\n\n')};
 else if(flow.name==='Storyboard')body={title:'Storyboard',text:sc.map(s=>`Panel ${s.no} | ${s.shot} | ${s.camera} | ${Math.round(c.dur/c.n)}s\n${beat(s)}`).join('\n\n')};
 else if(flow.name==='Plot Generator')body={title:t('Tiga arah plot','Three plot directions'),text:[['Rahasia','Secret',`rahasia lama di balik ${idea} terbongkar`,`an old secret behind ${idea} surfaces`],['Perlombaan','Race',`${hero} harus menyelesaikan ${idea} sebelum orang lain`,`${hero} must resolve ${idea} before someone else does`],['Pengorbanan','Sacrifice',`keberhasilan ${idea} menuntut kehilangan yang berharga`,`succeeding at ${idea} costs something precious`]].map((p,i)=>`${i+1}. ${t(p[0],p[1])}: ${t(p[2],p[3])}.`).join('\n')};
 else if(flow.name==='Character Development')body={title:t('Lembar karakter','Character sheet'),text:t(`Keinginan: menuntaskan ${idea}\nKebutuhan: belajar percaya pada orang lain\nKelemahan: ${pick(['terlalu keras kepala','takut gagal','sulit jujur'],c.variant)}\nLuka lama: pernah ditinggalkan saat paling butuh bantuan\nCara bicara: kalimat pendek, menghindar saat tersudut\nPerubahan: dari bertahan sendiri menjadi berani meminta bantuan`,`Want: to resolve ${idea}\nNeed: to learn to trust others\nFlaw: ${pick(['stubbornness','fear of failure','difficulty being honest'],c.variant)}\nWound: was left alone when help mattered most\nVoice: short sentences, deflects when cornered\nArc: from going it alone to asking for help`)};
 else body={title:t('Kerangka cerita','Story outline'),text:sc.map(s=>`${s.no}. ${s.beat[0]}: ${beat(s)}.`).join('\n')};
 return[...base,who,body,{title:t('Cek kesinambungan','Continuity check'),text:flow.rule}];
}

function social(c){
 const{t,idea,style,flow}=c,brand=Store.settings().brand;
 const hooks=[t(`Stop scroll kalau kamu lagi urus ${idea}.`,`Stop scrolling if you care about ${idea}.`),t(`Ternyata ${idea} tidak serumit itu.`,`${titleCase(idea)} is not as hard as you think.`),t(`3 kesalahan soal ${idea}.`,`3 mistakes about ${idea}.`),t(`Sebelum coba ${idea}, lihat ini.`,`Before you try ${idea}, watch this.`),t(`Aku baru tahu ini soal ${idea}.`,`I just learned this about ${idea}.`),t(`Jangan mulai ${idea} dulu!`,`Do not start ${idea} yet!`),t(`${titleCase(idea)}: sebelum vs sesudah.`,`${titleCase(idea)}: before vs after.`),t(`Kenapa ${idea} kamu belum jalan?`,`Why is your ${idea} not working?`),t(`Cara paling simpel untuk ${idea}.`,`The simplest way into ${idea}.`),t(`POV: akhirnya paham ${idea}.`,`POV: you finally get ${idea}.`)];
 const rot=hooks.map((_,i)=>pick(hooks,i+c.variant));
 const words=idea.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,'').split(' ').filter(w=>w.length>2);
 const plat={'TikTok Content':['fyp','tiktokindonesia'],'YouTube Shorts':['shorts','youtubeshorts'],'Instagram Reels':['reels','reelsindonesia'],'Facebook Reels':['reels','facebookreels']}[flow.name]||[];
 const tags=[...new Set([words.join(''),...words,brand.replace(/\s/g,'').toLowerCase(),...plat,'kontenkreator','tipskreator',style.replace(/\s/g,'').toLowerCase()])].filter(Boolean).slice(0,12).map(w=>'#'+w).join(' ');
 const cap=`${rot[0]}\n\n${t(`Simpan dulu, lalu coba versi kamu. Bagian mana dari ${idea} yang paling bikin penasaran? Tulis di komentar.`,`Save this and try your own version. Which part of ${idea} are you most curious about? Comment below.`)}`;
 if(flow.name==='Video Hook')return[{title:'10 hook',text:rot.map((h,i)=>`${i+1}. ${h}`).join('\n')}];
 if(flow.name==='Caption Generator')return[0,1,2].map(i=>({title:`Caption ${i+1}`,text:`${rot[i]}\n\n${cap.split('\n\n')[1]}\n\n${tags}`}));
 if(flow.name==='Hashtag Generator')return[{title:'Hashtag',text:tags},{title:t('Catatan','Note'),text:t('Hashtag disusun dari kata pada ide Anda, bukan data tren real-time.','Built from your idea words, not live trend data.')}];
 const stages=flow.steps,per=Math.round(c.dur/c.n*10)/10;
 const lines=[rot[0],t('Masalahnya, banyak yang langsung mulai tanpa arah.','The problem: most people start with no direction.'),t(`Ini cara simpelnya untuk ${idea}.`,`Here is the simple way to do ${idea}.`),t('Simpan dan kirim ke temanmu.','Save it and send it to a friend.')];
 return[{title:'Hook (pilihan)',text:rot.slice(0,3).join('\n')},
  {title:t('Skrip per scene','Scene script'),text:Array.from({length:c.n},(_,i)=>{const k=c.n===1?0:Math.round(i*3/(c.n-1));return`Scene ${i+1} (${per}s) - ${stages[k]}\nVisual: ${pick(SHOTS,i+c.variant)}, ${pick(CAMERAS,i+c.variant)}\n${t('Ucapan','Voice')}: ${lines[k]}`}).join('\n\n')},
  {title:'Video prompt',text:`Vertical ${c.ratio} ${style} video about ${idea}. ${flow.rule}${c.lock?` Creator: ${c.lock}.`:''} Natural light, authentic phone-camera look.`},
  {title:'Caption',text:cap},{title:'Hashtag',text:tags}];
}

const STOP=new Set('dan di ke dari yang untuk dengan pada the a an of for and in on with to atau ini itu'.split(' '));
const POOL={base:['business','concept','design','creative','modern','background','illustration','digital','marketing','advertising','presentation','website','banner','template','copy space','isolated','professional','colorful','minimal','contemporary','trendy','element','graphic','visual','idea','technology','lifestyle','communication','strategy','success','growth','innovation','development','service','company','promotion','media','poster','brochure','cover','layout','decoration','object','style','art','commercial','branding','information','social media','online','clean','simple','bright','horizontal','creativity','solution','project','teamwork'],
 'Flat vector':['vector','flat design','icon','symbol','scalable','editable','flat'],'Isometric vector':['isometric','vector','3d','infographic','editable'],'Line icon set':['icon set','line icon','outline','pictogram','vector','stroke'],'Commercial photography':['photography','photo','studio','realistic','close up','natural light'],'3D render':['3d','render','three dimensional','realistic','volume']};
function keywords(c,n=49){
 const words=c.idea.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,' ').split(/\s+/).filter(w=>w.length>1&&!STOP.has(w));
 const own=clean(c.f.extra).toLowerCase().split(',').map(clean).filter(Boolean);
 const list=[...new Set([...own,c.idea.toLowerCase(),...words,...(POOL[c.style]||[]),...POOL.base.slice(0,12),...POOL.base.slice(12).map((_,i,a)=>pick(a,i+c.variant*7))])];
 return{list:list.slice(0,n),relevant:new Set([...own,...words]).size};
}
const csv=rows=>rows.map(r=>r.map(v=>`"${String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`).join(',')).join('\n');

function stock(c){
 const{t,idea,style,flow,ratio}=c,type=flow.type;
 if(type==='prompt'||type==='clip'){
  const comps=['isolated on white background','generous copy space on the left','centered with soft shadow','top-down arrangement','diagonal dynamic layout'];
  return[...Array.from({length:c.n},(_,i)=>({title:`Prompt ${i+1}`,text:type==='clip'?`${style} stock footage of ${idea}. ${pick(CAMERAS,i+c.variant)}, ${pick(LIGHTS,i+c.variant)}. ${flow.rule} Aspect ratio ${ratio}, ${Math.min(10,Math.max(5,Math.round(c.dur/c.n)))} seconds.`:`${style} of ${idea}, ${pick(comps,i+c.variant)}. ${flow.rule} Aspect ratio ${ratio}, high resolution.`})),{title:'Negative prompt',text:'logo, brand, trademark, text, watermark, recognizable person, artifacts, deformed, blurry, noise'}];
 }
 if(type==='concept')return Array.from({length:c.n},(_,i)=>{const p=pick([['small business owners','website hero banner'],['educators','presentation slide'],['marketing teams','social media ad'],['health and wellness brands','brochure cover'],['fintech apps','onboarding screen'],['event organizers','poster']],i+c.variant);return{title:`${t('Konsep','Concept')} ${i+1}: ${p[1]}`,text:`${t('Pembeli','Buyer')}: ${p[0]}\n${t('Kegunaan','Use')}: ${p[1]}\nPrompt: ${style} showing ${idea} for a ${p[1]}, clear focal point, copy space, no text, no logos. Aspect ratio ${ratio}.`}});
 const k=keywords(c),kw=k.list.join(', ');
 const note={title:t('Wajib dicek','Check before upload'),text:t(`Keyword dirakit dari ide Anda (${k.relevant} kata inti) plus kata umum microstock. Hapus yang tidak sesuai gambar. Tulis ide dan keyword tambahan dalam bahasa Inggris. ${flow.rule}`,`Keywords combine your idea (${k.relevant} core words) with generic stock terms. Remove any that do not match the asset. ${flow.rule}`)};
 const kb={title:`${k.list.length} keywords`,text:kw};
 if(type==='keywords')return[kb,note];
 const file=clean(c.f.filename)||'file001.jpg';
 if(type==='adobe'){const title=clip(titleCase(`${idea} ${style}`),70);return[{title:`Title (${title.length}/70)`,text:title},kb,{title:'CSV (Adobe Stock)',text:csv([['Filename','Title','Keywords','Category','Releases'],[file,title,kw,'','']])},note];}
 const desc=clip(`${titleCase(idea)}, ${style.toLowerCase()} concept for design, marketing and presentation use`,200);
 return[{title:`Description (${desc.length}/200)`,text:desc},kb,{title:'CSV (Shutterstock)',text:csv([['Filename','Description','Keywords','Categories','Editorial','Mature content','illustration'],[file,desc,kw,'','no','no',/photo/i.test(style)?'no':'yes']])},note];
}


function dracin(c){
 const {idea,style,ratio,cast,flow}=c,n=c.n,hero=cast[0]||{name:'Tokoh utama',look:c.f.charDesc||'ciri visual perlu ditetapkan'},other=cast[1]||{name:'Tokoh kedua',look:'ciri visual kontras dan konsisten'};
 const beats=[['Cold open','Kejadian mengejutkan mengubah keadaan tokoh utama.'],['Pemicu','Perkenalkan tujuan, hubungan dan ketimpangan kekuasaan.'],['Konflik','Satu keputusan menimbulkan konsekuensi.'],['Rahasia','Ungkap petunjuk baru, sisakan pertanyaan lebih besar.'],['Tekanan','Tokoh memilih antara harga diri, cinta, keluarga atau keselamatan.'],['Titik balik','Tindakan mengubah hubungan atau arah konflik.'],['Konfrontasi','Hadapkan tokoh pada fakta yang dihindari.'],['Cliffhanger','Akhiri dengan pilihan, pengungkapan atau ancaman baru.']];
 const beatsNow=Array.from({length:n},(_,i)=>beats[Math.min(7,Math.floor(i*8/n))]);
 const character=[hero,other].map((x,i)=>`${x.name}\nIDENTITY LOCK: ${x.look}. Preserve face, eyes, skin tone, age appearance, hairstyle, body proportions, accessories and base costume in every scene.\nRole: ${i?'counterpart with independent goal, leverage and secret':'protagonist with desire, emotional wound, flaw and growth arc'}.\nVoice: distinct vocabulary, rhythm and emotional restraint.`).join('\n\n');
 const scene=beatsNow.map((b,i)=>`SCENE ${i+1} — ${b[0]}\nStory beat: ${b[1]}\nAction: one visible action, one reaction and one emotional subtext.\nShot: ${pick(SHOTS,i+c.variant)}. Camera: ${pick(CAMERAS,i+c.variant)}. Lighting: ${pick(LIGHTS,i+c.variant)}.\nDialogue: natural Indonesian dialogue with character names, intention and subtext.\nIMAGE PROMPT (English): ${style} Chinese drama frame, ${ratio}; ${hero.name} (${hero.look}) and ${other.name} (${other.look}); preserve exact identity, costume, location and screen direction; cinematic composition, expressive acting, no text, subtitles or watermark.\nVIDEO PROMPT (English): Animate this exact frame. Preserve faces, hair, costumes, props, lighting and location. Animate only the described action with subtle camera movement. No morphing or identity drift. End on a frame that connects to the next scene.`).join('\n\n---\n\n');
 return [
 {title:'1. Series concept & logline',text:`Title: ${titleCase(clip(idea,70))}\nGenre: ${flow.name}\nVisual style: ${style}\nPremise: ${idea}\nLogline: When the secret behind "${idea}" disrupts their lives, ${hero.name} must pursue a clear goal while navigating love, loyalty, status and hidden truths.`},
 {title:'2. Series bible — world & rules',text:'Define era, city, social hierarchy, family influence, institutions and central conflict. Establish 3–5 recurring locations with fixed architecture, palette, props and lighting. No unexplained time jumps, relationship changes, injuries, props or costume changes.'},
 {title:'3. Character bible — identity locks',text:character+'\n\nAssign every additional character a stable ID (CHAR-03, CHAR-04...) and define their appearance before their first scene.'},
 {title:'4. Relationship & secret map',text:'Public relationship: what outsiders believe.\nPrivate tension: what each character wants but refuses to say.\nPower balance: who has leverage and how it changes.\nCentral secret: plant at least two clues before revealing the truth.\nEmotional progression: distrust → cooperation → vulnerability → rupture → decision.'},
 {title:'5. Season episode arc',text:Array.from({length:8},(_,i)=>`EPISODE ${String(i+1).padStart(2,'0')}\nPurpose: ${i===0?'introduce world, goal and disruption':i===7?'pay off the season question with emotional resolution':'advance one relationship and one plot thread'}.\nMain beat: ${beats[i][1]}\nNew information: add a concrete clue, reversal or consequence.\nCharacter shift: show change through behavior.\nEnding hook: a new question or irreversible choice.`).join('\n\n')},
 {title:'6. Scene breakdown',text:beatsNow.map((b,i)=>`Scene ${i+1}: ${b[0]} — ${b[1]}`).join('\n')},
 {title:'7. Storyboard + image/video prompts',text:scene},
 {title:'8. Character reference prompts (English)',text:[hero,other].map(x=>`Production character reference sheet for ${x.name}: ${x.look}. Full-body front, side, back and three-quarter views, six facial expressions, neutral studio background, even lighting, fixed facial proportions and costume construction, no text or watermark. Canonical identity reference for all scenes.`).join('\n\n')},
 {title:'9. Continuity ledger & last-frame handoff',text:'Track character IDs and appearance; current costume and change scene; relationship status; secrets known by each character; injuries and emotional consequences; location layout; recurring props; timeline.\nLAST FRAME: record character positions, gaze, hand positions, props, costume, lighting, camera angle and emotional state. The next scene begins from this exact state unless a transition is written.'},
 {title:'10. Dialogue & voice direction',text:'Write natural Indonesian dialogue with distinct vocabulary, sentence length and rhythm. Add intention, subtext, emotion, intensity (1–5), pace and pauses. Avoid exposition dumps, generic filler and identical voices.'},
 {title:'11. Negative prompt',text:'identity drift, different face, changing hairstyle, inconsistent costume, age shift, changing accessories, extra fingers, deformed hands, duplicate characters, flicker, morphing, inconsistent props or location, impossible screen direction, subtitles, text, watermark, logo, low resolution, blurry'}
 ];
}

const BUILDERS={video,image,voice,story,social,stock};
function generate(mod,flow,fields,variant=0){
 const c=context(mod,flow,fields,variant),blocks=mod.id==='dracin'?dracin(c):BUILDERS[mod.type](c);
 const master=`You are the showrunner, screenwriter, continuity supervisor and AI video production director for an original Chinese short-drama series.
Expand the idea into specific, emotionally compelling, non-generic material. Use causal plot logic, distinct character voices, subtext, visual storytelling and meaningful reversals.
TASK: ${flow.name}
IDEA: ${c.idea}
VISUAL STYLE: ${c.style}; ASPECT RATIO: ${c.ratio}; SCENES IN THIS BATCH: ${c.n}
LANGUAGE: dialogue and narration in ${c.f.lang==='English'?'English':'Indonesian'}; image/video prompts in English.
PREVIOUS EPISODE / CONTINUITY: ${c.f.previousEpisode||'No previous episode supplied. Start a new story and establish the canon.'}
CHARACTER IDENTITY LOCKS:
${c.lock||'Establish named characters and full visual descriptions before writing scenes.'}
MANDATORY: maintain a coherent series bible; give each major character a goal, need, flaw, secret and distinct voice; preserve face, hair, age appearance, body proportions, costume and accessories; track relationships, secrets, props, injuries, locations and timeline; every scene needs cause, action, reaction and consequence; every episode ends with a meaningful hook; provide a continuity ledger and last-frame handoff; make every image/video prompt self-contained for Google Flow or other video tools.
Use the draft as a starting structure, then write fully developed, idea-specific content. Do not leave placeholders where actual story content is required.

DRAFT:
${blocks.map(b=>`## ${b.title}\n${b.text}`).join('\n\n')}`;
 return blocks.concat({title:'Master prompt (tempel ke ChatGPT / Gemini / Grok)',text:master,master:true});
}
