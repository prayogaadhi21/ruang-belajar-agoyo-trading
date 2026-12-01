/* =========================================================
   Ruang Belajar Agoyo Trading — DATA KONTEN
   Ubah/menambah materi, contoh, dan soal cukup di file ini.
   ========================================================= */

const CANDLE_SVG = `
<svg viewBox="0 0 460 220" width="460" role="img" aria-label="Anatomi candlestick bullish dan bearish">
  <text x="105" y="18" text-anchor="middle" font-weight="700" font-size="14">Bullish (naik)</text>
  <line x1="105" y1="30" x2="105" y2="200" stroke="#16a34a" stroke-width="3"/>
  <rect x="80" y="70" width="50" height="90" rx="3" fill="#16a34a"/>
  <text x="140" y="34" font-size="12">High (tertinggi)</text>
  <text x="140" y="74" font-size="12">Close (penutupan)</text>
  <text x="140" y="162" font-size="12">Open (pembukaan)</text>
  <text x="140" y="203" font-size="12">Low (terendah)</text>
  <text x="340" y="18" text-anchor="middle" font-weight="700" font-size="14">Bearish (turun)</text>
  <line x1="340" y1="30" x2="340" y2="200" stroke="#dc2626" stroke-width="3"/>
  <rect x="315" y="70" width="50" height="90" rx="3" fill="#dc2626"/>
  <text x="372" y="74" font-size="12">Open</text>
  <text x="372" y="162" font-size="12">Close</text>
  <text x="372" y="45" font-size="11">↑ sumbu atas</text>
  <text x="372" y="195" font-size="11">↓ sumbu bawah</text>
</svg>`;

const TREND_SVG = `
<svg viewBox="0 0 420 180" width="420" role="img" aria-label="Ilustrasi uptrend dengan higher high dan higher low">
  <polyline points="10,160 70,110 110,135 180,70 220,100 300,35 340,60 410,20" fill="none" stroke="#0f766e" stroke-width="3"/>
  <line x1="10" y1="160" x2="410" y2="45" stroke="#d97706" stroke-dasharray="6 5" stroke-width="2"/>
  <text x="70" y="102" font-size="11" text-anchor="middle">HH</text>
  <text x="180" y="62" font-size="11" text-anchor="middle">HH</text>
  <text x="300" y="27" font-size="11" text-anchor="middle">HH</text>
  <text x="110" y="152" font-size="11" text-anchor="middle">HL</text>
  <text x="220" y="117" font-size="11" text-anchor="middle">HL</text>
  <text x="340" y="77" font-size="11" text-anchor="middle">HL</text>
  <text x="400" y="78" font-size="11" text-anchor="end" fill="#d97706">garis tren (trendline)</text>
</svg>`;

const MATERI = [
{
  id: "dasar", judul: "Mengenal Trading", durasi: 8,
  ringkas: "Apa itu trading, bedanya dengan investasi, dan gaya-gaya trading.",
  isi: `
<p><strong>Trading</strong> adalah kegiatan membeli dan menjual suatu aset (saham, mata uang, emas, kripto, dll.) dalam jangka waktu relatif pendek untuk mendapat keuntungan dari <em>perubahan harga</em>.</p>
<h3>Trading vs Investasi</h3>
<div class="table-wrap"><table>
<tr><th>Aspek</th><th>Trading</th><th>Investasi</th></tr>
<tr><td>Jangka waktu</td><td>Menit – minggu</td><td>Bulan – tahun</td></tr>
<tr><td>Fokus</td><td>Pergerakan harga (teknikal)</td><td>Nilai dan kinerja aset (fundamental)</td></tr>
<tr><td>Frekuensi transaksi</td><td>Sering</td><td>Jarang</td></tr>
<tr><td>Waktu yang dibutuhkan</td><td>Perlu memantau pasar</td><td>Lebih santai</td></tr>
</table></div>
<h3>Gaya Trading</h3>
<ul>
<li><strong>Scalping</strong> — posisi dibuka beberapa detik hingga menit, target untung kecil tapi sering.</li>
<li><strong>Day trading</strong> — semua posisi dibuka dan ditutup <em>di hari yang sama</em>.</li>
<li><strong>Swing trading</strong> — menahan posisi beberapa hari hingga beberapa minggu, mengikuti "ayunan" harga.</li>
<li><strong>Position trading</strong> — menahan posisi berminggu-minggu sampai berbulan-bulan mengikuti tren besar.</li>
</ul>
<div class="box"><strong>Tips mentor:</strong> Pilih gaya yang cocok dengan waktu luang Anda. Jika bekerja penuh waktu, swing trading biasanya lebih realistis daripada scalping yang menuntut Anda terus di depan layar.</div>
<div class="box warn"><strong>Fakta penting:</strong> Trading bukan cara cepat kaya. Banyak pemula rugi di bulan-bulan awal karena masuk tanpa rencana dan tanpa manajemen risiko. Belajar dulu, latihan di akun demo, baru gunakan uang kecil.</div>`
},
{
  id: "pasar", judul: "Instrumen & Jam Pasar", durasi: 8,
  ringkas: "Saham, forex, emas, kripto — dan kapan pasar paling ramai.",
  isi: `
<h3>Instrumen yang umum diperdagangkan</h3>
<ul>
<li><strong>Saham</strong> — bukti kepemilikan perusahaan. Di Bursa Efek Indonesia (BEI), <strong>1 lot = 100 lembar saham</strong>.</li>
<li><strong>Forex (valas)</strong> — pasangan mata uang, misalnya EUR/USD. Anda membeli satu mata uang sekaligus menjual mata uang lainnya.</li>
<li><strong>Emas (XAU/USD)</strong> — harga emas dalam dolar AS per troy ounce. Sangat populer, tetapi pergerakannya bisa sangat cepat.</li>
<li><strong>Kripto</strong> — aset digital seperti Bitcoin. Pasar buka 24 jam, volatilitas sangat tinggi.</li>
</ul>
<h3>Sesi pasar forex (perkiraan WIB)</h3>
<p>Pasar forex buka 24 jam pada hari kerja, dibagi beberapa sesi. Jam bisa bergeser sekitar 1 jam karena perubahan musim (<em>daylight saving time</em>) di Eropa dan Amerika.</p>
<div class="table-wrap"><table>
<tr><th>Sesi</th><th>Perkiraan jam WIB</th><th>Karakter</th></tr>
<tr><td>Sydney / Tokyo (Asia)</td><td>± 04.00 – 15.00</td><td>Cenderung lebih tenang</td></tr>
<tr><td>London (Eropa)</td><td>± 14.00 – 23.00</td><td>Volume besar mulai masuk</td></tr>
<tr><td>New York (Amerika)</td><td>± 19.00 – 04.00</td><td>Banyak rilis data ekonomi AS</td></tr>
</table></div>
<div class="box"><strong>Overlap London–New York</strong> (sekitar pukul 19.00–23.00 WIB) biasanya menjadi waktu paling ramai dan paling bergejolak, terutama untuk EUR/USD dan emas.</div>`
},
{
  id: "istilah", judul: "Istilah Dasar & Jenis Order", durasi: 12,
  ringkas: "Bid/ask, spread, pip, lot, leverage, margin, dan jenis order.",
  isi: `
<h3>Istilah yang wajib dipahami</h3>
<ul>
<li><strong>Bid</strong> — harga saat Anda <em>menjual</em>. <strong>Ask</strong> — harga saat Anda <em>membeli</em>.</li>
<li><strong>Spread</strong> — selisih antara harga ask dan bid. Ini salah satu biaya trading.</li>
<li><strong>Buy (long)</strong> — untung jika harga naik. <strong>Sell (short)</strong> — untung jika harga turun.</li>
<li><strong>Pip</strong> — satuan perubahan harga di forex. Untuk sebagian besar pasangan seperti EUR/USD, <strong>1 pip = 0,0001</strong>. (Pasangan dengan JPY: 1 pip = 0,01.)</li>
<li><strong>Lot</strong> — ukuran transaksi. Di forex: 1 lot standar = 100.000 unit mata uang dasar; 0,1 lot (mini) = 10.000 unit; 0,01 lot (mikro) = 1.000 unit.</li>
<li><strong>Lot emas (XAU/USD)</strong> — umumnya 1 lot = 100 troy ounce, jadi 0,01 lot = 1 ounce. Cek spesifikasi kontrak di broker Anda karena bisa berbeda.</li>
</ul>
<h3>Leverage & Margin</h3>
<p><strong>Leverage</strong> memungkinkan Anda mengendalikan posisi lebih besar dari dana yang disetor. Leverage 1:100 berarti dengan margin 1 dolar Anda mengendalikan posisi senilai 100 dolar.</p>
<div class="formula">Margin = Nilai posisi ÷ Leverage</div>
<p><strong>Margin</strong> adalah dana jaminan yang "dikunci" broker saat posisi terbuka. Jika kerugian membuat ekuitas turun terlalu jauh, terjadi <strong>margin call</strong> dan posisi bisa ditutup paksa (<em>stop out</em>).</p>
<div class="box danger"><strong>Ingat:</strong> leverage memperbesar keuntungan <em>dan</em> kerugian. Leverage tinggi adalah penyebab utama akun pemula habis dengan cepat.</div>
<h3>Jenis order</h3>
<div class="table-wrap"><table>
<tr><th>Order</th><th>Kegunaan</th></tr>
<tr><td>Market order</td><td>Beli/jual langsung di harga pasar saat ini</td></tr>
<tr><td>Buy Limit</td><td>Beli di harga <strong>lebih rendah</strong> dari harga sekarang (menunggu harga turun dulu)</td></tr>
<tr><td>Sell Limit</td><td>Jual di harga <strong>lebih tinggi</strong> dari harga sekarang</td></tr>
<tr><td>Buy Stop</td><td>Beli di harga <strong>lebih tinggi</strong> dari harga sekarang (menunggu tembus/breakout)</td></tr>
<tr><td>Sell Stop</td><td>Jual di harga <strong>lebih rendah</strong> dari harga sekarang (menunggu tembus ke bawah)</td></tr>
<tr><td>Stop Loss (SL)</td><td>Menutup posisi otomatis untuk membatasi kerugian</td></tr>
<tr><td>Take Profit (TP)</td><td>Menutup posisi otomatis saat target untung tercapai</td></tr>
</table></div>`
},
{
  id: "candle", judul: "Membaca Candlestick", durasi: 10,
  ringkas: "Anatomi candle (OHLC) dan pola dasar: doji, hammer, engulfing.",
  isi: `
<p>Grafik candlestick menunjukkan 4 harga dalam satu periode (misalnya 1 jam): <strong>Open, High, Low, Close (OHLC)</strong>.</p>
<div class="figure">${CANDLE_SVG}</div>
<ul>
<li><strong>Candle bullish</strong> (biasanya hijau): harga <em>close lebih tinggi</em> dari open.</li>
<li><strong>Candle bearish</strong> (biasanya merah): harga <em>close lebih rendah</em> dari open.</li>
<li><strong>Badan (body)</strong>: jarak open–close. <strong>Sumbu (shadow/wick)</strong>: menunjukkan harga tertinggi dan terendah yang sempat tercapai.</li>
</ul>
<h3>Pola candle dasar</h3>
<ul>
<li><strong>Doji</strong> — open dan close hampir sama. Menandakan keraguan pasar; pembeli dan penjual seimbang.</li>
<li><strong>Hammer</strong> — badan kecil di atas, sumbu bawah panjang. Jika muncul setelah tren turun, bisa menjadi tanda potensi pembalikan naik.</li>
<li><strong>Shooting star</strong> — kebalikan hammer: sumbu atas panjang setelah tren naik, potensi pembalikan turun.</li>
<li><strong>Bullish engulfing</strong> — candle hijau besar "menelan" seluruh badan candle merah sebelumnya. Potensi naik.</li>
<li><strong>Bearish engulfing</strong> — candle merah besar menelan candle hijau sebelumnya. Potensi turun.</li>
</ul>
<div class="box warn"><strong>Penting:</strong> Pola candle bukan jaminan. Pola lebih bermakna jika muncul di area penting (support/resistance) dan dikonfirmasi candle berikutnya.</div>`
},
{
  id: "trend", judul: "Tren, Support & Resistance", durasi: 10,
  ringkas: "Mengenali arah pasar dan area harga penting.",
  isi: `
<h3>Mengenali tren</h3>
<div class="figure">${TREND_SVG}</div>
<ul>
<li><strong>Uptrend (naik)</strong>: puncak makin tinggi (<em>higher high</em>, HH) dan lembah makin tinggi (<em>higher low</em>, HL).</li>
<li><strong>Downtrend (turun)</strong>: puncak makin rendah (<em>lower high</em>) dan lembah makin rendah (<em>lower low</em>).</li>
<li><strong>Sideways</strong>: harga bergerak mendatar di dalam rentang tertentu.</li>
</ul>
<p>Pepatah populer: <em>"The trend is your friend"</em> — bagi pemula, mengikuti arah tren umumnya lebih aman daripada melawannya.</p>
<h3>Support & Resistance</h3>
<ul>
<li><strong>Support</strong> — area harga di mana tekanan beli cenderung kuat sehingga penurunan sering tertahan ("lantai").</li>
<li><strong>Resistance</strong> — area harga di mana tekanan jual cenderung kuat sehingga kenaikan sering tertahan ("atap").</li>
<li><strong>Role reversal</strong> — resistance yang ditembus dengan kuat sering berubah menjadi support, dan sebaliknya.</li>
</ul>
<div class="box"><strong>Cara praktis:</strong> Tandai area di mana harga berkali-kali berbalik arah. Anggap sebagai <em>zona</em> (rentang), bukan satu garis yang presisi.</div>`
},
{
  id: "indikator", judul: "Indikator Teknikal Dasar", durasi: 10,
  ringkas: "Moving Average, RSI, dan MACD sebagai alat bantu.",
  isi: `
<h3>Moving Average (MA)</h3>
<p>MA adalah rata-rata harga dalam periode tertentu (misalnya MA 50 = rata-rata 50 candle terakhir). Gunanya untuk melihat arah tren dengan lebih halus.</p>
<ul>
<li>Harga di atas MA → cenderung tren naik; di bawah MA → cenderung tren turun.</li>
<li><strong>Golden cross</strong>: MA periode pendek memotong ke atas MA periode panjang (sinyal naik).</li>
<li><strong>Death cross</strong>: MA periode pendek memotong ke bawah MA periode panjang (sinyal turun).</li>
</ul>
<h3>RSI (Relative Strength Index)</h3>
<p>RSI bernilai 0–100 untuk mengukur kekuatan pergerakan harga.</p>
<ul>
<li>RSI di atas 70 → sering dianggap <strong>overbought</strong> (jenuh beli).</li>
<li>RSI di bawah 30 → sering dianggap <strong>oversold</strong> (jenuh jual).</li>
<li>Dalam tren kuat, RSI bisa bertahan lama di area ekstrem — jadi jangan langsung melawan tren.</li>
</ul>
<h3>MACD</h3>
<p>MACD membandingkan dua moving average untuk melihat momentum. Persilangan garis MACD dan garis sinyal sering dipakai sebagai konfirmasi perubahan momentum.</p>
<div class="box warn"><strong>Kesalahan umum pemula:</strong> memasang terlalu banyak indikator. Indikator dihitung dari harga, sehingga sifatnya <em>tertinggal (lagging)</em>. Gunakan 1–2 indikator sebagai konfirmasi, bukan sinyal pasti.</div>`
},
{
  id: "risiko", judul: "Manajemen Risiko", durasi: 14,
  ringkas: "Aturan 1–2%, ukuran posisi, risk:reward, dan stop loss.",
  isi: `
<p>Manajemen risiko adalah <strong>kunci bertahan</strong> di dunia trading. Trader yang baik tidak selalu benar, tetapi kerugiannya kecil dan keuntungannya lebih besar.</p>
<h3>1. Aturan 1–2% per transaksi</h3>
<p>Batasi kerugian maksimal setiap transaksi sebesar 1–2% dari modal. Dengan begitu, rangkaian kekalahan beruntun tidak menghabiskan akun.</p>
<div class="formula">Risiko (Rp) = Modal × % risiko</div>
<h3>2. Menghitung ukuran posisi (position sizing)</h3>
<div class="formula">Jumlah unit = Risiko (Rp) ÷ (Harga entry − Harga stop loss)</div>
<p>Contoh saham: modal Rp10.000.000, risiko 2% = Rp200.000. Entry Rp1.000, stop loss Rp950 → risiko per lembar Rp50 → 200.000 ÷ 50 = 4.000 lembar = <strong>40 lot</strong>.</p>
<h3>3. Risk : Reward (RR)</h3>
<div class="formula">RR = (Target − Entry) ÷ (Entry − Stop loss)</div>
<p>Dengan RR 1:2, Anda cukup benar sekitar 34% dari transaksi untuk tidak rugi (di luar biaya).</p>
<div class="formula">Win rate impas = 1 ÷ (1 + R)   → R = 2 → 1 ÷ 3 ≈ 33,3%</div>
<h3>4. Bahaya drawdown besar</h3>
<div class="table-wrap"><table>
<tr><th>Rugi modal</th><th>Kenaikan yang dibutuhkan untuk balik modal</th></tr>
<tr><td>10%</td><td>11,1%</td></tr><tr><td>25%</td><td>33,3%</td></tr>
<tr><td>50%</td><td>100%</td></tr><tr><td>75%</td><td>300%</td></tr>
</table></div>
<div class="box danger"><strong>Aturan emas:</strong> selalu pasang stop loss, jangan memindahkan stop loss menjauh saat harga melawan Anda, dan jangan menambah posisi yang sedang rugi tanpa rencana (averaging down tanpa batas).</div>`
},
{
  id: "psikologi", judul: "Psikologi Trading", durasi: 8,
  ringkas: "FOMO, revenge trading, overtrading, dan cara menjaga disiplin.",
  isi: `
<p>Banyak trader gagal bukan karena kurang ilmu analisis, tetapi karena emosi. Kenali "musuh dari dalam" berikut:</p>
<ul>
<li><strong>FOMO</strong> (<em>fear of missing out</em>) — takut ketinggalan, lalu masuk saat harga sudah naik jauh tanpa setup yang jelas.</li>
<li><strong>Revenge trading</strong> — membuka posisi secara impulsif untuk "membalas" kerugian sebelumnya, biasanya dengan lot lebih besar.</li>
<li><strong>Overtrading</strong> — terlalu sering bertransaksi di luar rencana karena bosan atau ingin cepat untung.</li>
<li><strong>Takut mengambil keputusan</strong> — ragu masuk meski setup sesuai rencana, atau menutup posisi untung terlalu cepat.</li>
<li><strong>Serakah</strong> — tidak mengambil untung sesuai rencana sehingga untung berubah menjadi rugi.</li>
</ul>
<h3>Cara menjaga disiplin</h3>
<ol>
<li>Tulis aturan trading Anda dan patuhi seperti SOP kerja.</li>
<li>Tentukan batas rugi harian/mingguan. Jika tercapai, berhenti dulu.</li>
<li>Gunakan ukuran lot yang membuat Anda tetap tenang.</li>
<li>Evaluasi lewat jurnal, bukan lewat perasaan.</li>
</ol>`
},
{
  id: "plan", judul: "Trading Plan & Jurnal", durasi: 8,
  ringkas: "Menyusun rencana trading dan mencatat setiap transaksi.",
  isi: `
<h3>Isi trading plan minimal</h3>
<ol>
<li><strong>Tujuan & modal</strong> — berapa dana yang siap Anda pertaruhkan (dana yang jika hilang tidak mengganggu kebutuhan hidup).</li>
<li><strong>Instrumen & waktu</strong> — misalnya hanya EUR/USD dan emas di sesi London–New York.</li>
<li><strong>Aturan entry</strong> — kondisi pasti kapan Anda boleh masuk.</li>
<li><strong>Aturan exit</strong> — letak stop loss dan take profit.</li>
<li><strong>Manajemen risiko</strong> — risiko per transaksi, batas rugi harian, jumlah posisi maksimal.</li>
</ol>
<h3>Jurnal trading</h3>
<p>Catat setiap transaksi: tanggal, instrumen, arah (buy/sell), entry, SL, TP, hasil, alasan masuk, dan kondisi emosi. Setelah 20–30 transaksi, Anda bisa melihat pola: setup mana yang paling menguntungkan dan kesalahan apa yang berulang.</p>
<h3>Akun demo</h3>
<p>Akun demo memakai uang virtual. Berguna untuk belajar platform dan menguji strategi tanpa risiko. Namun, emosi saat memakai uang sungguhan berbeda, jadi saat pindah ke akun riil mulailah dengan lot sangat kecil.</p>
<div class="box"><strong>Tips mentor:</strong> Anggap trading seperti menjalankan usaha: ada rencana, ada pencatatan, ada evaluasi berkala.</div>`
},
{
  id: "aman", judul: "Legalitas & Keamanan", durasi: 6,
  ringkas: "Memilih platform legal dan mengenali investasi bodong.",
  isi: `
<h3>Cek legalitas sebelum menyetor dana</h3>
<ul>
<li><strong>Saham</strong>: gunakan perusahaan sekuritas yang terdaftar dan diawasi <strong>OJK</strong>, anggota Bursa Efek Indonesia.</li>
<li><strong>Forex & komoditi berjangka (termasuk emas)</strong>: pialang berjangka harus memiliki izin dari <strong>Bappebti</strong>.</li>
<li><strong>Aset kripto</strong>: sejak Januari 2025 pengaturan dan pengawasannya beralih dari Bappebti ke <strong>OJK</strong>.</li>
</ul>
<p>Cek nama perusahaan langsung di situs resmi regulator, bukan dari tautan yang dikirim orang lain.</p>
<h3>Tanda-tanda investasi bodong</h3>
<ul>
<li>Menjanjikan keuntungan tetap dan tinggi (misalnya "pasti 10% per bulan") tanpa risiko.</li>
<li>Meminta dana ditransfer ke rekening pribadi.</li>
<li>Menawarkan "robot trading" atau "akun dikelola" dengan bonus merekrut anggota baru.</li>
<li>Mendesak Anda segera bergabung atau menambah dana.</li>
</ul>
<div class="box danger"><strong>Prinsip sederhana:</strong> di pasar keuangan, tidak ada keuntungan pasti. Siapa pun yang menjanjikan untung pasti patut dicurigai. Hubungi OJK (kontak 157) jika ragu.</div>`
}
];

/* ---------- CONTOH SOAL DENGAN PEMBAHASAN BERTAHAP ---------- */
const CONTOH = [
{
  id: "c1", topik: "risiko", judul: "Menghitung ukuran posisi saham",
  soal: "Modal Anda Rp10.000.000. Anda menetapkan risiko maksimal 2% per transaksi. Anda ingin membeli saham di harga Rp1.000 dengan stop loss di Rp950. Berapa lot yang boleh dibeli?",
  langkah: [
    "Hitung risiko maksimal dalam rupiah: Rp10.000.000 × 2% = <strong>Rp200.000</strong>.",
    "Hitung risiko per lembar: Rp1.000 − Rp950 = <strong>Rp50 per lembar</strong>.",
    "Hitung jumlah lembar: Rp200.000 ÷ Rp50 = <strong>4.000 lembar</strong>.",
    "Ubah ke lot (1 lot = 100 lembar): 4.000 ÷ 100 = <strong>40 lot</strong>.",
    "Cek kecukupan dana: 4.000 × Rp1.000 = Rp4.000.000, masih di bawah modal Rp10.000.000. ✔"
  ],
  jawaban: "Maksimal 40 lot. Jika stop loss tersentuh, kerugian sekitar Rp200.000 (2% modal), belum termasuk biaya transaksi."
},
{
  id: "c2", topik: "risiko", judul: "Menghitung risk : reward",
  soal: "Anda membeli di harga 2.000, stop loss di 1.900, dan take profit di 2.300. Berapa rasio risk : reward-nya?",
  langkah: [
    "Hitung risiko: 2.000 − 1.900 = <strong>100</strong>.",
    "Hitung potensi untung: 2.300 − 2.000 = <strong>300</strong>.",
    "Bandingkan: 100 : 300, lalu sederhanakan dengan membagi 100."
  ],
  jawaban: "Risk : reward = 1 : 3. Setiap 1 bagian risiko berpotensi menghasilkan 3 bagian keuntungan."
},
{
  id: "c3", topik: "risiko", judul: "Win rate minimal agar impas",
  soal: "Strategi Anda selalu memakai risk : reward 1 : 2. Berapa persen minimal transaksi harus menang agar tidak rugi (tanpa biaya)?",
  langkah: [
    "Gunakan rumus: win rate impas = 1 ÷ (1 + R), dengan R = 2.",
    "Hitung: 1 ÷ (1 + 2) = 1 ÷ 3 = <strong>0,333</strong>.",
    "Ubah ke persen: 0,333 × 100% ≈ <strong>33,3%</strong>.",
    "Cek: dari 3 transaksi, 1 menang (+2R) dan 2 kalah (−2R) → total 0R. Impas. ✔"
  ],
  jawaban: "Sekitar 33,3%. Di atas angka itu (dan setelah memperhitungkan biaya), strategi berpotensi menguntungkan."
},
{
  id: "c4", topik: "istilah", judul: "Nilai pip pada forex",
  soal: "Anda buy EUR/USD sebesar 0,1 lot. Harga naik 30 pip. Berapa keuntungan Anda dalam dolar AS?",
  langkah: [
    "1 lot standar EUR/USD = 100.000 unit, nilai 1 pip = 100.000 × 0,0001 = <strong>$10</strong>.",
    "Untuk 0,1 lot (10.000 unit), nilai 1 pip = <strong>$1</strong>.",
    "Keuntungan = 30 pip × $1 = <strong>$30</strong>."
  ],
  jawaban: "Keuntungan sekitar $30 (belum dikurangi spread/komisi)."
},
{
  id: "c5", topik: "istilah", judul: "Untung-rugi pada emas (XAU/USD)",
  soal: "Anda buy XAU/USD 0,01 lot di harga 2.400,00 lalu menutup di 2.405,00. Dengan asumsi 1 lot = 100 ounce, berapa keuntungan Anda?",
  langkah: [
    "Ukuran posisi: 0,01 lot × 100 ounce = <strong>1 ounce</strong>.",
    "Pergerakan harga: 2.405,00 − 2.400,00 = <strong>$5 per ounce</strong>.",
    "Keuntungan: 1 ounce × $5 = <strong>$5</strong>."
  ],
  jawaban: "Keuntungan sekitar $5. Perhatikan: pada 1 lot, pergerakan yang sama bernilai $500 — itulah mengapa ukuran lot emas harus dihitung cermat."
},
{
  id: "c6", topik: "istilah", judul: "Menghitung margin dengan leverage",
  soal: "Anda ingin membuka buy 1 lot EUR/USD di harga 1,1000 dengan leverage 1:100. Berapa margin yang dibutuhkan?",
  langkah: [
    "Nilai posisi: 100.000 EUR × 1,1000 = <strong>$110.000</strong>.",
    "Rumus margin: nilai posisi ÷ leverage.",
    "Margin: $110.000 ÷ 100 = <strong>$1.100</strong>."
  ],
  jawaban: "Dibutuhkan margin sekitar $1.100. Artinya dana kecil bisa mengendalikan posisi besar — risikonya juga besar."
},
{
  id: "c7", topik: "risiko", judul: "Pemulihan setelah drawdown",
  soal: "Modal Rp20.000.000 turun menjadi Rp10.000.000. Berapa persen kenaikan yang dibutuhkan untuk kembali ke Rp20.000.000?",
  langkah: [
    "Kerugian: (20 jt − 10 jt) ÷ 20 jt = <strong>50%</strong>.",
    "Kenaikan yang dibutuhkan: (20 jt − 10 jt) ÷ 10 jt = 10 jt ÷ 10 jt = <strong>1</strong>.",
    "Ubah ke persen: 1 × 100% = <strong>100%</strong>."
  ],
  jawaban: "Butuh kenaikan 100%. Inilah alasan menjaga kerugian tetap kecil jauh lebih mudah daripada memulihkannya."
},
{
  id: "c8", topik: "pasar", judul: "Untung trading saham",
  soal: "Anda membeli 10 lot saham di Rp500 dan menjualnya di Rp560. Berapa keuntungan kotor Anda?",
  langkah: [
    "Jumlah lembar: 10 lot × 100 = <strong>1.000 lembar</strong>.",
    "Selisih harga: Rp560 − Rp500 = <strong>Rp60 per lembar</strong>.",
    "Keuntungan kotor: 1.000 × Rp60 = <strong>Rp60.000</strong>."
  ],
  jawaban: "Keuntungan kotor Rp60.000, belum dikurangi biaya beli/jual dari sekuritas dan pajak penjualan."
}
];

/* ---------- BANK SOAL (a = indeks jawaban benar, 0-3) ---------- */
const SOAL = [
{ id:1, t:"dasar", q:"Apa perbedaan utama trading dan investasi?", o:["Trading fokus pada pergerakan harga jangka pendek, investasi fokus pada nilai aset jangka panjang","Trading selalu untung, investasi selalu rugi","Trading hanya untuk saham, investasi hanya untuk emas","Tidak ada perbedaan sama sekali"], a:0, p:"Trading memanfaatkan perubahan harga dalam waktu relatif singkat, sedangkan investasi menahan aset lebih lama berdasarkan nilai/fundamental. Keduanya tetap berisiko." },
{ id:2, t:"dasar", q:"Gaya trading yang membuka dan menutup semua posisi dalam hari yang sama disebut…", o:["Position trading","Swing trading","Day trading","Investasi jangka panjang"], a:2, p:"Day trading menutup seluruh posisi sebelum hari perdagangan berakhir sehingga tidak ada posisi yang menginap." },
{ id:3, t:"dasar", q:"Swing trading umumnya menahan posisi selama…", o:["Beberapa detik","Beberapa hari hingga beberapa minggu","Lebih dari 10 tahun","Tidak pernah menahan posisi"], a:1, p:"Swing trader mengikuti 'ayunan' harga yang biasanya berlangsung beberapa hari sampai beberapa minggu." },
{ id:4, t:"pasar", q:"Di Bursa Efek Indonesia, 1 lot saham sama dengan…", o:["1 lembar","10 lembar","100 lembar","1.000 lembar"], a:2, p:"Di BEI, 1 lot = 100 lembar saham. Jadi membeli 5 lot berarti membeli 500 lembar." },
{ id:5, t:"istilah", q:"Spread adalah…", o:["Keuntungan bersih per transaksi","Selisih antara harga ask (beli) dan bid (jual)","Jumlah modal minimal","Batas kerugian harian"], a:1, p:"Spread adalah selisih harga ask dan bid, dan merupakan salah satu biaya trading yang ditanggung trader." },
{ id:6, t:"istilah", q:"Pada pasangan EUR/USD, 1 pip setara dengan perubahan harga sebesar…", o:["0,01","0,1","0,0001","1"], a:2, p:"Untuk sebagian besar pasangan mata uang (selain pasangan JPY), 1 pip = 0,0001. Contoh: 1,1000 → 1,1001 = naik 1 pip." },
{ id:7, t:"istilah", q:"Leverage 1:100 artinya…", o:["Keuntungan dijamin 100 kali lipat","Dengan margin 1 bagian, Anda dapat mengendalikan posisi 100 bagian","Anda wajib bertransaksi 100 kali","Kerugian maksimal 1%"], a:1, p:"Leverage memperbesar ukuran posisi relatif terhadap dana jaminan (margin). Keuntungan dan kerugian sama-sama ikut membesar." },
{ id:8, t:"istilah", q:"Apa risiko utama penggunaan leverage tinggi bagi pemula?", o:["Spread menjadi nol","Kerugian ikut membesar sehingga modal bisa habis dengan cepat","Tidak bisa memasang stop loss","Pasar menjadi tutup"], a:1, p:"Leverage tinggi membuat pergerakan harga kecil berdampak besar pada saldo. Itulah sebab utama akun pemula sering habis." },
{ id:9, t:"istilah", q:"Harga emas saat ini 2.400. Anda ingin membeli hanya jika harga turun ke 2.380. Jenis order yang tepat adalah…", o:["Buy Stop","Buy Limit","Sell Stop","Market order"], a:1, p:"Buy Limit dipasang di bawah harga saat ini untuk membeli di harga yang lebih murah." },
{ id:10, t:"istilah", q:"Anda ingin membeli hanya jika harga berhasil menembus resistance di atas harga sekarang. Order yang tepat adalah…", o:["Buy Limit","Sell Limit","Buy Stop","Sell Stop"], a:2, p:"Buy Stop dipasang di atas harga saat ini untuk masuk ketika harga menembus (breakout) ke atas." },
{ id:11, t:"candle", q:"Candlestick bullish menunjukkan bahwa…", o:["Harga close lebih tinggi dari harga open","Harga close lebih rendah dari harga open","Harga tidak bergerak","Pasar sedang tutup"], a:0, p:"Candle bullish (umumnya hijau) terbentuk saat harga penutupan lebih tinggi daripada harga pembukaan." },
{ id:12, t:"candle", q:"Ujung sumbu (shadow) atas pada candlestick menunjukkan…", o:["Harga pembukaan","Harga penutupan","Harga tertinggi yang sempat tercapai pada periode itu","Volume transaksi"], a:2, p:"Ujung sumbu atas adalah harga tertinggi (High), ujung sumbu bawah adalah harga terendah (Low)." },
{ id:13, t:"candle", q:"Candle doji (open ≈ close) umumnya menandakan…", o:["Tren pasti berlanjut kuat","Keraguan/keseimbangan antara pembeli dan penjual","Pasar akan tutup","Spread melebar"], a:1, p:"Doji menunjukkan pembeli dan penjual relatif seimbang. Maknanya lebih kuat bila muncul di area penting dan dikonfirmasi candle berikutnya." },
{ id:14, t:"candle", q:"Pola hammer yang muncul di akhir tren turun bisa menjadi tanda…", o:["Potensi pembalikan naik","Tren turun pasti berlanjut","Pasar akan sideways selamanya","Saatnya menambah lot sebesar-besarnya"], a:0, p:"Hammer (badan kecil, sumbu bawah panjang) menunjukkan penolakan harga rendah. Di akhir downtrend, ini bisa menjadi tanda awal pembalikan naik, tetapi tetap perlu konfirmasi." },
{ id:15, t:"trend", q:"Ciri-ciri uptrend adalah…", o:["Lower high dan lower low","Higher high dan higher low","Harga datar terus","Tidak ada candle hijau"], a:1, p:"Uptrend ditandai puncak yang makin tinggi (higher high) dan lembah yang makin tinggi (higher low)." },
{ id:16, t:"trend", q:"Support adalah…", o:["Area harga tempat tekanan beli cenderung menahan penurunan","Area harga tempat harga pasti naik 100%","Biaya yang dibayar ke broker","Nama indikator teknikal"], a:0, p:"Support adalah area 'lantai' di mana permintaan cenderung cukup kuat untuk menahan penurunan harga. Bukan jaminan, karena support bisa ditembus." },
{ id:17, t:"trend", q:"Resistance yang ditembus dengan kuat sering kali berubah menjadi…", o:["Spread","Support","Margin call","Doji"], a:1, p:"Konsep ini disebut role reversal: resistance yang sudah ditembus sering berperan sebagai support saat harga kembali mengujinya." },
{ id:18, t:"indikator", q:"RSI di atas 70 sering dianggap sebagai kondisi…", o:["Oversold (jenuh jual)","Overbought (jenuh beli)","Netral sempurna","Pasar tutup"], a:1, p:"RSI di atas 70 sering disebut overbought. Namun dalam tren naik yang kuat, RSI bisa bertahan lama di atas 70." },
{ id:19, t:"indikator", q:"Golden cross terjadi ketika…", o:["MA periode pendek memotong ke atas MA periode panjang","MA periode pendek memotong ke bawah MA periode panjang","RSI tepat di angka 50","Harga sama dengan spread"], a:0, p:"Golden cross adalah sinyal bullish saat MA pendek (misalnya MA 50) memotong ke atas MA panjang (misalnya MA 200)." },
{ id:20, t:"indikator", q:"Bagaimana sebaiknya pemula menggunakan indikator teknikal?", o:["Memasang sebanyak mungkin indikator","Menganggap setiap sinyal indikator pasti benar","Menggunakannya sebagai alat bantu konfirmasi, bukan sinyal pasti","Tidak perlu melihat harga sama sekali"], a:2, p:"Indikator dihitung dari harga sehingga sifatnya tertinggal (lagging). Gunakan 1–2 indikator untuk konfirmasi dalam rencana trading." },
{ id:21, t:"risiko", q:"Aturan umum manajemen risiko untuk pemula adalah membatasi kerugian per transaksi sebesar…", o:["1–2% dari modal","25% dari modal","50% dari modal","Seluruh modal"], a:0, p:"Risiko 1–2% per transaksi membuat akun tetap bertahan meski mengalami beberapa kekalahan beruntun." },
{ id:22, t:"risiko", q:"Modal Anda Rp20.000.000 dan risiko per transaksi 1%. Berapa kerugian maksimal per transaksi?", o:["Rp20.000","Rp200.000","Rp2.000.000","Rp1.000.000"], a:1, p:"Rp20.000.000 × 1% = Rp200.000." },
{ id:23, t:"risiko", q:"Entry 2.000, stop loss 1.900, take profit 2.300. Rasio risk : reward-nya adalah…", o:["1 : 1","1 : 2","1 : 3","3 : 1"], a:2, p:"Risiko = 2.000 − 1.900 = 100. Reward = 2.300 − 2.000 = 300. Jadi 100 : 300 = 1 : 3." },
{ id:24, t:"risiko", q:"Dengan risk : reward 1 : 2, berapa win rate minimal agar impas (tanpa biaya)?", o:["Sekitar 10%","Sekitar 33%","Sekitar 50%","Sekitar 67%"], a:1, p:"Win rate impas = 1 ÷ (1 + R) = 1 ÷ 3 ≈ 33,3%." },
{ id:25, t:"risiko", q:"Jika modal turun 50%, berapa persen kenaikan yang dibutuhkan untuk kembali ke modal awal?", o:["50%","75%","100%","150%"], a:2, p:"Contoh: 10 jt turun menjadi 5 jt. Untuk kembali ke 10 jt perlu tambahan 5 jt, yaitu 100% dari 5 jt." },
{ id:26, t:"risiko", q:"Modal Rp10.000.000, risiko 2%, entry saham Rp500, stop loss Rp480. Berapa lot maksimal yang boleh dibeli?", o:["10 lot","40 lot","100 lot","200 lot"], a:2, p:"Risiko = Rp200.000. Risiko per lembar = Rp20. Jumlah lembar = 200.000 ÷ 20 = 10.000 lembar = 100 lot. Nilai pembelian Rp5.000.000, masih di bawah modal." },
{ id:27, t:"istilah", q:"Pada EUR/USD, nilai 1 pip untuk 1 lot standar (100.000 unit) adalah sekitar…", o:["$0,10","$1","$10","$100"], a:2, p:"100.000 × 0,0001 = $10 per pip untuk 1 lot standar." },
{ id:28, t:"istilah", q:"Anda buy XAU/USD 0,1 lot (asumsi 1 lot = 100 ounce). Harga naik $8. Berapa keuntungan Anda?", o:["$8","$80","$800","$0,80"], a:1, p:"0,1 lot = 10 ounce. Keuntungan = 10 × $8 = $80." },
{ id:29, t:"risiko", q:"Fungsi utama stop loss adalah…", o:["Menjamin posisi selalu untung","Membatasi kerugian pada level yang sudah direncanakan","Menambah lot otomatis","Menghapus spread"], a:1, p:"Stop loss menutup posisi otomatis saat harga mencapai batas kerugian yang telah direncanakan sejak awal." },
{ id:30, t:"psikologi", q:"Membuka posisi secara impulsif untuk 'membalas' kerugian sebelumnya disebut…", o:["Hedging","Revenge trading","Swing trading","Position sizing"], a:1, p:"Revenge trading didorong emosi, biasanya dengan lot lebih besar dan tanpa setup, sehingga sering memperbesar kerugian." },
{ id:31, t:"psikologi", q:"Masuk pasar karena takut ketinggalan kenaikan harga tanpa setup yang jelas adalah tanda…", o:["Disiplin tinggi","FOMO (fear of missing out)","Manajemen risiko yang baik","Analisis fundamental"], a:1, p:"FOMO membuat trader masuk di harga yang sudah jauh bergerak dan tanpa rencana stop loss yang jelas." },
{ id:32, t:"psikologi", q:"Overtrading adalah…", o:["Bertransaksi terlalu sering di luar rencana trading","Memakai stop loss di setiap posisi","Menulis jurnal setiap hari","Membaca berita ekonomi"], a:0, p:"Overtrading terjadi karena bosan, serakah, atau ingin cepat untung, dan memperbesar biaya serta risiko." },
{ id:33, t:"plan", q:"Manakah yang WAJIB ada dalam trading plan?", o:["Aturan entry, aturan exit, dan manajemen risiko","Daftar grup sinyal gratis","Target untung pasti setiap hari","Nama broker teman"], a:0, p:"Trading plan minimal memuat kapan masuk, kapan keluar (SL/TP), dan berapa risiko per transaksi, serta instrumen dan waktu trading." },
{ id:34, t:"plan", q:"Apa manfaat utama jurnal trading?", o:["Agar terlihat sibuk","Mengevaluasi kekuatan dan kesalahan berulang berdasarkan data","Menghindari bayar spread","Menjamin untung bulan depan"], a:1, p:"Jurnal membantu menemukan pola: setup yang paling menguntungkan dan kesalahan yang terus berulang." },
{ id:35, t:"aman", q:"Sebelum menyetor dana ke pialang forex/komoditi berjangka di Indonesia, langkah pertama yang tepat adalah…", o:["Mengecek izin pialang di Bappebti","Langsung transfer agar dapat bonus","Bertanya ke grup media sosial saja","Memilih yang paling banyak iklan"], a:0, p:"Pialang berjangka (forex, komoditi termasuk emas) wajib berizin Bappebti. Cek langsung di situs resmi regulator." },
{ id:36, t:"aman", q:"Manakah tanda investasi atau trading bodong?", o:["Menjelaskan risiko secara terbuka","Menjanjikan keuntungan tetap tinggi tanpa risiko","Terdaftar resmi di regulator","Memberi edukasi manajemen risiko"], a:1, p:"Di pasar keuangan tidak ada keuntungan pasti. Janji profit tetap yang tinggi adalah tanda bahaya utama." },
{ id:37, t:"plan", q:"Apa manfaat akun demo bagi pemula?", o:["Menghasilkan uang sungguhan tanpa modal","Berlatih menggunakan platform dan menguji strategi tanpa risiko uang sungguhan","Menjamin hasil yang sama di akun riil","Menghilangkan emosi selamanya"], a:1, p:"Akun demo bagus untuk latihan. Namun emosi di akun riil berbeda, jadi mulai akun riil dengan lot sangat kecil." },
{ id:38, t:"pasar", q:"Pada pasar forex, waktu yang umumnya paling ramai dan bergejolak adalah…", o:["Akhir pekan","Overlap sesi London–New York","Tengah malam sesi Sydney saja","Saat libur Natal"], a:1, p:"Saat sesi London dan New York sama-sama buka (sekitar 19.00–23.00 WIB, bisa bergeser 1 jam), volume transaksi biasanya paling besar." },
{ id:39, t:"istilah", q:"Margin call terjadi ketika…", o:["Posisi untung besar","Ekuitas turun sampai level margin mencapai batas yang ditetapkan broker","Anda menelepon broker","Spread menjadi nol"], a:1, p:"Margin call adalah peringatan saat dana jaminan tidak lagi mencukupi. Jika terus turun, posisi bisa ditutup paksa (stop out)." },
{ id:40, t:"istilah", q:"Posisi sell (short) akan menghasilkan keuntungan jika…", o:["Harga naik","Harga turun","Harga tidak bergerak","Spread melebar"], a:1, p:"Pada posisi sell, Anda menjual di harga tinggi dan menutupnya di harga yang lebih rendah, sehingga untung saat harga turun." }
];
