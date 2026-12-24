/* Konfigurasi modul. Tambah workflow baru cukup di file ini. */
const ICONS={
 motion:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
 dracin:'<path d="M3 9l9-5 9 5M5 9v11h14V9M2 9h20M9 20v-6h6v6"/>',
 cartoon:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 3 4 3 4-3 4-3M9 9h.01M15 9h.01"/>',
 anime:'<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
 cinema:'<path d="M3 8h18v12H3zM3 8l2-5 4 1-2 4M9 4l5 1-2 3M14 5l6 1-1 2"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 voice:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>',
 story:'<path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/>',
 social:'<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M10 9l5 3-5 3z"/>',
 stock:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
 history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 saved:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 fav:'<path d="M12 3l2.8 5.8 6.2.8-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.8z"/>',
 settings:'<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'
};

/* W(nama, instruksi khusus, langkah, tipe opsional) */
const W=(name,rule,steps,type)=>({name,rule,steps:steps.split('|'),type,id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-')});

const MODULES=[
{id:'motion',name:'Motion 3D Studio',icon:'motion',color:'#5ad1f5',type:'video',beats:'motion',desc:'Animasi 3D, Lego, dan gerak kartun',styles:['Stylized 3D render','Claymation 3D','Toy brick 3D','Low-poly 3D','Glossy motion graphics'],flows:[
 W('Text to Animation','Turn the written idea into clear physical actions, one main action per shot.','Uraikan teks|Tentukan aksi|Prompt gambar|Prompt gerak'),
 W('Voice to Animation','Time every movement and lip-sync to the recorded voice-over; leave a beat of silence between lines.','Tulis voice-over|Rekam atau buat suara|Potong per baris|Animasikan sesuai audio'),
 W('3D Character','Start with a turnaround sheet (front, side, back, three-quarter) before animating.','Desain karakter|Turnaround|Uji ekspresi|Animasi'),
 W('Lego Animation','Everything is built from toy interlocking bricks; stop-motion feel at 12 fps, no brand logos.','Bangun set balok|Pose figur|Gerak stop-motion|Gabungkan'),
 W('Cartoon Motion','Use squash and stretch, anticipation, overshoot and settle.','Pose kunci|Anticipation|Overshoot|Settle'),
 W('Scene Generator','Focus on environment depth with foreground, midground and background layers.','Tentukan lokasi|Susun lapisan|Atur cahaya|Gerakkan kamera')]},
{id:'dracin',name:'Dracin Studio',icon:'dracin',color:'#ff6b7a',type:'video',beats:'drama',desc:'Drama Tiongkok pendek dan berepisode',styles:['Realistic Chinese drama','Modern C-drama glossy','Wuxia period film','Xianxia fantasy','Moody neo-noir drama'],flows:[
 W('Chinese Drama Creator','Build a hook in the first 3 seconds, a status conflict, and a cliffhanger.','Premis|Karakter|Konflik status|Cliffhanger'),
 W('Romance Drama','Slow-burn tension through eye contact and small gestures; keep it tasteful.','Pertemuan|Ketegangan|Salah paham|Pengakuan','romance'),
 W('Historical Drama','Imperial-era hanfu, palace architecture, court etiquette; no modern objects.','Era|Kostum|Intrik istana|Keputusan','historical'),
 W('Fantasy Drama','Xianxia world with one consistent magic rule and its cost.','Aturan sihir|Kebangkitan|Harga kekuatan|Takdir','fantasy'),
 W('Action Drama','Readable fight choreography: one move and one reaction per shot, no gore.','Ancaman|Koreografi|Titik balik|Resolusi','action'),
 W('Short Drama','Vertical short drama: conflict immediately, one twist, end unresolved.','Hook|Penghinaan|Twist|Gantung'),
 W('Episode Generator','Open with a 1-shot recap of the previous episode and close on a new question.','Recap|Konflik baru|Eskalasi|Gantung'),
 W('Character Consistency','Lock face, hairstyle, outfit and accessories; reuse the identical character block in every prompt.','Lembar referensi|Kunci ciri|Uji sudut|Uji ekspresi'),
 W('Scene by Scene Prompt','Each scene prompt must be self-contained and match the last frame of the previous one.','Pecah adegan|Prompt gambar|Prompt video|Cek kesinambungan')]},
{id:'cartoon',name:'Cartoon Studio',icon:'cartoon',color:'#ffc24b',type:'video',beats:'cartoon',desc:'Kartun 2D, 3D, dan cerita anak',styles:['Flat 2D cartoon','Glossy 3D family film','Hand-drawn storybook','Paper cut-out','Rubber hose retro'],flows:[
 W('2D Cartoon','Bold clean outlines, flat colors, limited shading.','Desain datar|Palet|Pose|Animasi'),
 W('3D Cartoon','Soft rounded shapes, subsurface skin, warm global illumination.','Model|Material|Cahaya|Animasi'),
 W('Pixar-inspired style','Warm family-feature 3D look with expressive eyes; original characters only.','Emosi inti|Desain|Ekspresi|Momen hangat'),
 W('Kids Animation','Age-safe, gentle pacing, one simple positive lesson, short sentences.','Pelajaran|Masalah kecil|Coba lagi|Berhasil'),
 W('Funny Cartoon','Set up, escalate twice, pay off with a visual gag.','Setup|Eskalasi|Gagal lucu|Punchline'),
 W('Cartoon Story','Complete arc with a clear want, obstacle and change.','Keinginan|Rintangan|Usaha|Perubahan')]},
{id:'anime',name:'Anime Studio',icon:'anime',color:'#c59bff',type:'video',beats:'anime',desc:'Karakter, aksi, dan episode anime',styles:['Modern TV anime','Anime film painterly','90s cel anime','Shonen high-energy','Soft shojo'],flows:[
 W('Anime Character','Produce a character sheet: full body, turnaround, 4 expressions, outfit details.','Konsep|Turnaround|Ekspresi|Detail'),
 W('Anime Story','Inner monologue carries the theme.','Dunia|Tujuan|Konflik|Tekad'),
 W('Anime Action','Speed lines, impact frames, smear frames; no gore.','Tantangan|Serangan|Impact|Kebangkitan','action'),
 W('Anime Romance','Small gestures, sunset light, drifting petals; keep it wholesome.','Pertemuan|Gugup|Jarak|Jujur','romance'),
 W('Anime Cinematic','Wide painterly backgrounds with slow camera drift.','Lanskap|Suasana|Momen|Penutup'),
 W('Anime Episode','Cold open, two-part conflict, next-episode teaser.','Cold open|Bagian A|Bagian B|Teaser')]},
{id:'cinematic',name:'Cinematic Studio',icon:'cinema',color:'#ff9457',type:'video',beats:'cinema',desc:'Trailer, film pendek, kamera, cahaya',styles:['Photorealistic cinema','Teal and orange blockbuster','35mm film grain','Black and white noir','Naturalistic indie'],flows:[
 W('Movie Trailer','Escalating montage, short lines, title card at the end.','Dunia|Ancaman|Montase|Judul'),
 W('Short Film','One character, one decision, show rather than tell.','Situasi|Gangguan|Keputusan|Akibat'),
 W('Cinematic Scene','A single location; build tension through blocking and lens choice.','Blocking|Lensa|Cahaya|Momen'),
 W('Camera Movement','Every shot demonstrates a different, clearly named camera move.','Pilih gerak|Titik awal|Titik akhir|Kecepatan'),
 W('Lighting Direction','Every shot specifies key, fill, back light, color temperature and contrast.','Key|Fill|Backlight|Warna'),
 W('Shot Generator','Cover the moment with varied shot sizes and keep the 180-degree rule.','Wide|Medium|Close-up|Insert')]},
{id:'image',name:'Image Studio',icon:'image',color:'#5af5b0',type:'image',desc:'Prompt gambar, produk, dan vektor',styles:['Photorealistic','Digital illustration','Flat vector','3D render','Watercolor','Minimal editorial'],flows:[
 W('Text to Image Prompt','Describe subject, action, setting, composition, lens and light in that order.','Subjek|Latar|Komposisi|Cahaya'),
 W('Character Design','Character sheet on a plain background: front, side, back, expressions, color swatches.','Siluet|Turnaround|Ekspresi|Palet'),
 W('Background Generator','Environment only, no people, clear empty space for a character to be placed.','Lokasi|Kedalaman|Ruang kosong|Cahaya'),
 W('Product Photography','Studio product shot; keep product shape, label and color exactly as in the reference photo.','Unggah foto produk|Permukaan|Cahaya|Sudut'),
 W('Illustration','Editorial illustration with one clear focal point and a limited palette.','Konsep|Sketsa|Palet|Detail'),
 W('Vector Illustration','Flat vector shapes, closed paths, limited solid colors, no gradients mesh, white background.','Bentuk|Warna solid|Cek tepi|Trace'),
 W('Consistent Character','Reuse the exact same identity description; change only pose, expression and setting.','Referensi|Kunci ciri|Variasi pose|Bandingkan')]},
{id:'voice',name:'Voice Studio',icon:'voice',color:'#7ea2ff',type:'voice',desc:'Naskah suara, dialog, dan efek',styles:['Hangat dan tenang','Energik','Dramatis','Profesional','Ceria'],flows:[
 W('Voice Over Script','Conversational sentences, about 2.3 words per second.','Hook|Isi|Bukti|Ajakan'),
 W('Character Dialogue','Two voices with distinct rhythm; subtext over exposition.','Situasi|Pancingan|Benturan|Sikap'),
 W('Narration','Third-person narrator, vivid but economical.','Pembuka|Latar|Peristiwa|Penutup'),
 W('Emotional Voice Direction','Give emotion, intensity 1-5, pace and breath for every line.','Emosi awal|Naik|Puncak|Reda'),
 W('Sound Effects Prompt','Describe source, material, space, distance and duration; no music.','Ambience|Aksi|Aksen|Transisi','sfx')]},
{id:'story',name:'Story Studio',icon:'story',color:'#f59be0',type:'story',desc:'Cerita, naskah, storyboard, plot',styles:['Drama','Komedi','Misteri','Petualangan','Horor ringan','Inspiratif'],flows:[
 W('Story Writer','Prose with sensory detail and a clear change in the protagonist.','Premis|Babak 1|Babak 2|Babak 3'),
 W('Script Writer','Screenplay format: scene heading, action, character, dialogue.','Slugline|Aksi|Dialog|Transisi'),
 W('Storyboard','Each panel: shot size, composition, action, camera, duration.','Panel|Komposisi|Gerak|Durasi'),
 W('Plot Generator','Offer three distinct plot directions before expanding the strongest.','Tiga arah|Pilih|Titik balik|Akhir'),
 W('Character Development','Define want, need, flaw, wound, voice and arc.','Keinginan|Kebutuhan|Kelemahan|Perubahan'),
 W('Episode Continuation','Continue from the summary given in the idea field without contradicting it.','Ringkasan|Benang terbuka|Konflik baru|Gantung')]},
{id:'social',name:'Social Media Studio',icon:'social',color:'#c8f55a',type:'social',desc:'TikTok, Shorts, Reels, caption',styles:['UGC natural','Edukasi cepat','Storytelling','Jualan halus','Komedi'],flows:[
 W('TikTok Content','Native and casual, pattern interrupt in the first second.','Hook|Masalah|Solusi|CTA'),
 W('YouTube Shorts','Searchable title, payoff that loops back to the opening.','Judul|Hook|Isi|Loop'),
 W('Instagram Reels','Visual-first, save-worthy, clear cover text.','Cover|Hook|Nilai|Simpan'),
 W('Facebook Reels','Relatable for a broad audience, on-screen text for silent viewing.','Teks layar|Cerita|Ajakan|Komentar'),
 W('Video Hook','Ten different hook angles, each under 12 words.','Penasaran|Masalah|Bukti|Kontra'),
 W('Caption Generator','First line must stand alone before the "more" fold.','Baris pembuka|Isi|CTA|Tagar'),
 W('Hashtag Generator','Mix broad, niche and intent tags; avoid unrelated trending tags.','Luas|Niche|Niat|Brand')]},
{id:'stock',name:'Microstock Studio',icon:'stock',color:'#ff7fd1',type:'stock',desc:'Prompt stok, metadata, 49 keyword',styles:['Commercial photography','Flat vector','Isometric vector','3D render','Line icon set'],flows:[
 W('Stock Image Prompt','Commercially safe: no logos, brands, trademarks, readable text or recognizable people.','Konsep|Komposisi|Ruang teks|Cek rilis','prompt'),
 W('Stock Video Prompt','Stable 5-10 second clip, seamless motion, no logos or text.','Konsep|Gerak|Stabilitas|Loop','clip'),
 W('Adobe Stock Metadata','Title up to 70 characters; keywords ordered by importance; label AI-generated content when submitting.','Judul|Keyword|Kategori|CSV','adobe'),
 W('Shutterstock Metadata','Description up to 200 characters; up to 50 keywords; check the current policy on AI content before uploading.','Deskripsi|Keyword|Kategori|CSV','shutter'),
 W('49 Keywords Generator','Exactly 49 unique, relevant keywords; delete any that do not match the asset.','Subjek|Konsep|Gaya|Saring','keywords'),
 W('Vector Prompt Generator','Clean editable vector look, consistent stroke, isolated on white.','Set|Gaya garis|Grid|Trace','prompt'),
 W('Commercial Concept Generator','Ideas a buyer would license: clear use case and copy space.','Pembeli|Kebutuhan|Visual|Seri','concept')]}
];

/* Beat: [nama, aksi (EN), aksi (ID), dialog ID, dialog EN] */
const BEATS={
 motion:[['Opening','the character enters and notices the key object','karakter masuk dan menemukan objek utama','Hei, apa itu?','Hey, what is that?'],['Try','the character interacts with it for the first time','karakter mencoba untuk pertama kali','Aku coba, ya.','Let me try.'],['Surprise','something unexpected bursts into motion','terjadi kejutan yang bergerak cepat','Wah, di luar dugaan!','Whoa, I did not expect that!'],['Payoff','the result is revealed in a joyful pose','hasil akhir ditunjukkan dengan pose gembira','Berhasil!','It works!']],
 drama:[['Hook','the protagonist is publicly underestimated','tokoh utama diremehkan di depan umum','Kamu pikir kamu pantas berdiri di sini?','You think you belong here?'],['Conflict','the rival presses with a cruel condition','pesaing menekan dengan syarat kejam','Tanda tangani, lalu pergi.','Sign it, then leave.'],['Secret','a clue about the protagonist\'s true identity appears','muncul petunjuk jati diri sang tokoh','Kamu belum tahu siapa aku.','You do not know who I am yet.'],['Turn','a powerful ally arrives and the room falls silent','sekutu berpengaruh datang dan suasana hening','Maaf kami terlambat.','Forgive us for being late.'],['Cliffhanger','the rival realizes the truth, cut before the answer','pesaing menyadari kebenaran, potong sebelum jawaban','Tidak mungkin... kamu?','Impossible... you?']],
 romance:[['Meeting','two people meet by accident and their eyes lock','dua orang bertemu tak sengaja dan saling tatap','Maaf, aku tidak lihat.','Sorry, I did not see you.'],['Closeness','a small kind gesture draws them closer','perhatian kecil mendekatkan mereka','Kamu selalu lupa bawa payung.','You always forget your umbrella.'],['Misunderstanding','one sees something out of context and pulls away','salah paham membuat salah satu menjauh','Tidak perlu dijelaskan.','No need to explain.'],['Confession','they finally speak honestly face to face','mereka akhirnya jujur berhadapan','Aku tidak pernah ingin kamu pergi.','I never wanted you to leave.']],
 historical:[['Decree','an imperial decree arrives at the courtyard','titah kaisar tiba di halaman','Titah telah turun.','The decree has been issued.'],['Intrigue','a courtier plots behind a painted screen','pejabat bersiasat di balik sekat lukis','Malam ini semuanya berubah.','Tonight everything changes.'],['Trial','the protagonist answers accusations in the great hall','tokoh utama menjawab tuduhan di balairung','Hamba punya bukti.','I have proof.'],['Choice','loyalty and family collide','kesetiaan dan keluarga berbenturan','Jika harus memilih, aku memilih kebenaran.','If I must choose, I choose the truth.']],
 fantasy:[['Omen','the sky changes above a mountain sect','langit berubah di atas perguruan pegunungan','Segel itu retak.','The seal has cracked.'],['Awakening','hidden power awakens with glowing symbols','kekuatan tersembunyi bangkit dengan simbol bercahaya','Apa yang terjadi padaku?','What is happening to me?'],['Price','using the power costs a cherished memory','kekuatan menuntut harga sebuah kenangan','Setiap jurus mengambil ingatanku.','Each spell takes a memory.'],['Destiny','the protagonist faces the ancient being','tokoh berhadapan dengan makhluk kuno','Aku tidak akan lari lagi.','I will not run again.']],
 action:[['Threat','the opponent blocks the only way out','lawan menutup satu-satunya jalan','Berhenti di situ.','Stop right there.'],['Clash','a fast exchange of blows, one dodge and one counter','adu jurus cepat, satu elakan satu balasan','Cuma itu?','Is that all?'],['Low point','the protagonist is pushed to one knee','tokoh utama terdesak berlutut','Belum selesai.','This is not over.'],['Comeback','one decisive move turns the fight','satu gerakan penentu membalikkan keadaan','Sekarang giliranku.','Now it is my turn.']],
 cartoon:[['Want','the hero spots something they really want','tokoh melihat sesuatu yang sangat diinginkan','Aku mau itu!','I want that!'],['Obstacle','a silly obstacle gets in the way','muncul rintangan konyol','Aduh, kok bisa begini?','Oh no, how did this happen?'],['Attempt','a creative plan goes wrong in a funny way','rencana kreatif gagal dengan lucu','Rencana B!','Plan B!'],['Lesson','with help from a friend the hero succeeds','dengan bantuan teman tokoh berhasil','Ternyata bersama lebih mudah.','It is easier together.']],
 anime:[['Cold open','wind moves across the scene as the hero looks ahead','angin berembus saat tokoh menatap ke depan','Hari itu semuanya dimulai.','That was the day it all began.'],['Challenge','a rival or problem appears','muncul rival atau masalah','Kamu belum siap.','You are not ready.'],['Resolve','close-up on eyes as determination builds','close-up mata saat tekad menguat','Aku tidak akan menyerah.','I will not give up.'],['Teaser','a mysterious figure watches from afar','sosok misterius mengamati dari jauh','Menarik...','Interesting...']],
 cinema:[['Establish','the world is introduced in a wide view','dunia cerita diperkenalkan dari jauh','Semuanya tampak biasa.','Everything looked ordinary.'],['Disturb','a detail breaks the normal routine','satu detail mengganggu rutinitas','Ada yang tidak beres.','Something is wrong.'],['Escalate','the stakes rise and movement quickens','taruhan naik dan gerak makin cepat','Kita kehabisan waktu.','We are out of time.'],['Decide','the protagonist makes an irreversible choice','tokoh mengambil keputusan yang tak bisa dibatalkan','Aku yang akan pergi.','I will go.'],['Afterimage','a quiet final image lingers','gambar akhir yang hening','...','...']]
};

const CHARACTERS={
 'Wanita muda':'young Indonesian woman, 23, oval face, warm tan skin, shoulder-length black hair, mustard cardigan over white tee, dark jeans, small silver earrings',
 'Pria muda':'young Indonesian man, 25, square jaw, short black side-parted hair, navy bomber jacket, grey tee, black trousers, white sneakers',
 'CEO drama Tiongkok':'Chinese man, 30, sharp jawline, slicked-back black hair, charcoal three-piece suit, silver tie pin, calm piercing eyes',
 'Pewaris tersembunyi':'Chinese woman, 24, delicate face, long straight black hair, plain cream blouse, long beige skirt, jade pendant',
 'Pendekar':'swordsman, 26, high black ponytail, layered white and indigo hanfu, leather bracers, jade-hilted sword',
 'Anak petualang':'cheerful 8-year-old child, round face, short brown hair, yellow raincoat, red boots, tiny green backpack',
 'Robot maskot':'small friendly robot, white rounded body, teal screen face, two antenna, orange joint rings',
 'Hewan lucu':'small orange cat with big amber eyes, white paws, blue bandana',
 'Tanpa karakter':''
};
const RATIOS=['9:16','16:9','1:1','4:5','3:4','4:3','21:9'];
const PLATFORMS=[
 ['ChatGPT','https://chatgpt.com/'],['Gemini','https://gemini.google.com/app'],['Google Flow','https://labs.google/fx/tools/flow'],
 ['Whisk (kini di Flow)','https://labs.google/fx/tools/flow'],['Grok','https://grok.com/'],['Adobe Firefly','https://firefly.adobe.com/'],['Suno','https://suno.com/create']
];
