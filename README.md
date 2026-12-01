# Ruang Belajar Agoyo Trading

Aplikasi web pembelajaran trading untuk pemula. Dibuat dengan HTML, CSS, dan JavaScript murni — tanpa server, tanpa API Key, tanpa biaya layanan AI.

## Fitur
- 10 modul materi (dasar trading, instrumen, istilah & order, candlestick, tren/support-resistance, indikator, manajemen risiko, psikologi, trading plan, legalitas).
- 8 contoh soal dengan pembahasan yang dibuka langkah demi langkah.
- Bank soal 48 nomor (8 di antaranya soal bergambar); urutan soal dan pilihan jawaban diacak setiap sesi.
- Ilustrasi SVG di setiap materi: banner, diagram sesi pasar, jenis order, pola candle, support/resistance, MA & RSI, risk:reward, drawdown, emosi, trading plan, dan tanda bahaya investasi bodong.
- Pilihan 10, 20, atau 30 soal, serta filter per topik.
- Koreksi dan penilaian otomatis, nilai per topik, pembahasan setelah evaluasi.
- Ulangi soal yang salah (per sesi maupun kumpulan semua soal yang pernah salah).
- Progres tersimpan di perangkat (localStorage), bisa diunduh/dipulihkan sebagai cadangan.
- Responsif untuk HP, tablet, dan komputer; mendukung mode gelap otomatis.

## Struktur
```
index.html   ← halaman utama
style.css    ← tampilan
data.js      ← materi, contoh soal, bank soal (edit di sini)
app.js       ← logika aplikasi
gambar.js    ← semua gambar/ilustrasi (SVG) dan soal bergambar
gambar.css   ← gaya untuk gambar
favicon.svg  ← ikon
```

## Publikasi ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `ruang-belajar-agoyo-trading`), pilih **Public**.
2. Klik **Add file → Upload files**, unggah semua file di folder ini. Klik **Commit changes**.
3. Buka **Settings → Pages**. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1–2 menit. Situs tersedia di `https://NAMA-AKUN.github.io/ruang-belajar-agoyo-trading/`.

## Menambah soal
Buka `data.js`, tambahkan objek baru di array `SOAL`:
```js
{ id:49, t:"risiko", q:"Pertanyaan…", o:["Pilihan A","Pilihan B","Pilihan C","Pilihan D"], a:0, p:"Pembahasan…" }
```
- `id` harus unik, `t` = id topik materi, `a` = indeks jawaban benar (0 = pilihan pertama).

## Catatan
Konten bersifat edukasi, bukan saran investasi. Trading berisiko tinggi.
