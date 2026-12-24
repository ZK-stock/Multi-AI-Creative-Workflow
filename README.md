# ZK Creative AI Studio
One Studio, Unlimited Creativity. HTML, CSS, JavaScript murni. Tanpa backend dan tanpa API.

## Publikasi di GitHub Pages
1. Salin folder `ai-studio/` ke root repository website Anda (jangan timpa file lain).
2. Commit dan push ke branch yang dipakai GitHub Pages.
3. Buka `https://USERNAME.github.io/NAMA-REPO/ai-studio/` (atau `https://domain-anda/ai-studio/`).

Bisa juga dicoba lokal: buka `index.html` langsung di browser.

## Struktur
- `js/data.js` modul, workflow, karakter, alur cerita, link platform
- `js/generator.js` template hasil per tipe modul
- `js/storage.js` localStorage, ekspor/impor
- `js/app.js` tampilan, navigasi, tombol

Workflow baru: tambahkan satu baris `W(...)` pada modul di `data.js`.

## Batasan versi 1
- Hasil dirakit dari template, bukan ditulis AI. Dialog dan alur berupa draf; pakai tombol Open/Master prompt untuk menyempurnakannya.
- Keyword microstock tidak berasal dari data pencarian. Cek satu per satu.
- Data hanya ada di browser yang dipakai.
- Google Whisk sudah dipindah ke Google Flow (30 April 2026), jadi tombolnya membuka Flow.
