/* =========================================================
   Ruang Belajar Agoyo Trading — GAMBAR & ILUSTRASI
   Semua gambar digambar dengan SVG (tanpa file gambar luar,
   tanpa biaya). Dimuat setelah data.js dan sebelum app.js.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Pembantu menggambar ---------- */
  function svg(w, h, label, inner, y0) {
    return '<svg class="ill" viewBox="0 ' + (y0 || 0) + ' ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }
  function fig(s, cap) {
    return '<figure class="fig">' + s + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';
  }
  function inl(s) { return '<span class="figwrap">' + s + '</span>'; }
  function T(x, y, t, o) { return '<text x="' + x + '" y="' + y + '" ' + (o || '') + '>' + t + '</text>'; }
  function L(x1, y1, x2, y2, o) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + (o || '') + '/>'; }
  function R(x, y, w, h, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ' + (o || '') + '/>'; }
  function P(pts, o) { return '<polyline points="' + pts + '" fill="none" ' + (o || '') + '/>'; }
  function C(x, y, r, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + (o || '') + '/>'; }
  function candle(x, yo, yc, yh, yl, w) {
    w = w || 14;
    var c = yc < yo ? 'up' : 'dn';
    return L(x, yh, x, yl, 'class="s-' + c + '" stroke-width="2"') +
      R(x - w / 2, Math.min(yo, yc), w, Math.max(Math.abs(yo - yc), 2), 'rx="2" class="i-' + c + '"');
  }
  function series(x0, step, arr, w) {
    return arr.map(function (v, i) { return candle(x0 + i * step, v[0], v[1], v[2], v[3], w); }).join('');
  }
  function walk(seed, n, y0, drift) {
    var s = seed, y = y0, out = [];
    function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < n; i++) {
      var o = y, c = Math.max(30, Math.min(155, y0 + drift * 0.75 * (i + 1) + (r() - 0.5) * 40));
      if (Math.abs(c - o) < 6) c = o + (c >= o ? 8 : -8);
      out.push([o, c, Math.min(o, c) - 4 - r() * 12, Math.max(o, c) + 4 + r() * 12]);
      y = c;
    }
    return out;
  }
  function pts(arr, ox, oy) { return arr.map(function (p) { return (p[0] + ox) + ',' + (p[1] + oy); }).join(' '); }
  var B = 'font-weight="700"';
  var MID = 'text-anchor="middle"';

  /* ---------- Ikon tiap modul (kotak 100 x 100) ---------- */
  var ICON = {
    dasar: R(12, 18, 76, 50, 'rx="5" class="i-pri"') + R(18, 24, 64, 38, 'rx="2" class="i-card"') +
      P('22,56 36,46 46,50 60,34 76,28', 'class="s-up" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"') +
      '<path d="M4 72h92l-8 10H12z" class="i-mut"/>',
    pasar: C(44, 46, 32, 'class="i-pri"') + '<ellipse cx="44" cy="46" rx="13" ry="32" fill="none" class="s-card" stroke-width="3"/>' +
      '<path d="M12 46h64M17 30h54M17 62h54" fill="none" class="s-card" stroke-width="3"/>' +
      C(74, 74, 18, 'class="i-acc"') + T(74, 81, '$', MID + ' font-size="20" font-weight="800" class="t-card"'),
    istilah: '<path d="M50 24C38 16 22 16 10 20v58c12-4 28-4 40 4z" class="i-pri"/><path d="M50 24c12-8 28-8 40-4v58c-12-4-28-4-40 4z" class="i-acc"/>' +
      '<path d="M20 34h20M20 44h20M20 54h16M60 34h20M60 44h20M60 54h16" fill="none" class="s-card" stroke-width="3" stroke-linecap="round"/>',
    candle: candle(25, 70, 40, 26, 82, 16) + candle(50, 45, 64, 34, 78, 16) + candle(75, 60, 18, 10, 68, 16),
    trend: P('10,82 34,58 50,68 84,26', 'class="s-pri" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"') +
      '<path d="M66 22h22v22" fill="none" class="s-pri" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' + L(8, 92, 92, 92, 'class="s-mut" stroke-width="3"'),
    indikator: '<path d="M12 70a38 38 0 0 1 76 0" fill="none" class="s-line" stroke-width="12"/>' +
      '<path d="M12 70a38 38 0 0 1 22-34" fill="none" class="s-up" stroke-width="12"/><path d="M66 36a38 38 0 0 1 22 34" fill="none" class="s-dn" stroke-width="12"/>' +
      L(50, 70, 70, 40, 'class="s-ink" stroke-width="5" stroke-linecap="round"') + C(50, 70, 7, 'class="i-ink"') + T(50, 94, 'RSI', MID + ' font-size="14" font-weight="800"'),
    risiko: '<path d="M50 8l36 14v24c0 24-16 40-36 48C30 86 14 70 14 46V22z" class="i-pri"/>' + T(50, 62, '2%', MID + ' font-size="28" font-weight="800" class="t-card"'),
    psikologi: C(46, 50, 36, 'class="i-acc"') + C(34, 44, 4, 'class="i-ink"') + C(58, 44, 4, 'class="i-ink"') +
      '<path d="M32 60q14 12 28 0" fill="none" class="s-ink" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M80 66c6-8 18-2 10 8l-10 10-10-10c-8-10 4-16 10-8z" class="i-dn"/>',
    plan: R(18, 14, 64, 80, 'rx="6" class="i-pri"') + R(24, 22, 52, 66, 'rx="3" class="i-card"') + R(36, 8, 28, 12, 'rx="4" class="i-mut"') +
      '<path d="M30 38l4 4 8-8M30 56l4 4 8-8M30 74l4 4 8-8" fill="none" class="s-up" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M48 38h22M48 56h22M48 74h16" fill="none" class="s-mut" stroke-width="4" stroke-linecap="round"/>',
    aman: '<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" class="s-mut" stroke-width="8"/>' + R(18, 44, 64, 48, 'rx="8" class="i-pri"') +
      C(50, 64, 7, 'class="i-card"') + R(47, 66, 6, 14, 'rx="2" class="i-card"')
  };

  var NAMA = {};
  MATERI.forEach(function (m) { NAMA[m.id] = m.judul; });

  /* ---------- Banner di atas setiap materi ---------- */
  function banner(id, seed, drift) {
    var grid = [45, 90, 135].map(function (y) { return L(250, y, 780, y, 'class="s-line" stroke-dasharray="4 6"'); }).join('');
    var y0 = drift < 0 ? 128 : drift > 0 ? 55 : 92;
    return svg(800, 180, 'Ilustrasi ' + NAMA[id],
      R(0, 0, 800, 180, 'rx="16" class="i-bg"') + grid + series(290, 38, walk(seed, 13, y0, drift), 16) +
      C(125, 90, 66, 'class="i-card"') + '<g transform="translate(75 40)">' + ICON[id] + '</g>');
  }

  /* ---------- Gambar penjelas di dalam materi ---------- */
  var F = {};

  // Gaya trading
  F.gaya = fig(svg(720, 205, 'Perbandingan lama menahan posisi tiap gaya trading',
    ['detik', 'menit', 'jam', 'hari', 'minggu', 'bulan'].map(function (t, i) {
      var x = 190 + i * 100;
      return L(x, 22, x, 170, 'class="s-line" stroke-dasharray="3 5"') + T(x, 192, t, MID + ' font-size="13" class="t-mut"');
    }).join('') +
    [['Scalping', 190, 300, 'i-dn'], ['Day trading', 270, 400, 'i-acc'], ['Swing trading', 480, 600, 'i-pri'], ['Position trading', 580, 690, 'i-up']].map(function (r, i) {
      var y = 30 + i * 36;
      return T(10, y + 15, r[0], 'font-size="14" ' + B) + R(r[1], y, r[2] - r[1], 20, 'rx="10" class="' + r[3] + '"');
    }).join('')), 'Perkiraan lama menahan posisi pada tiap gaya trading.');

  // Sesi pasar forex (WIB)
  function hx(h) { return 60 + h * 27; }
  F.sesi = fig(svg(740, 200, 'Jam sesi pasar forex dalam WIB',
    R(hx(19), 18, hx(23) - hx(19), 122, 'rx="6" class="i-acc" opacity=".25"') +
    [0, 3, 6, 9, 12, 15, 18, 21, 24].map(function (h) {
      return L(hx(h), 18, hx(h), 150, 'class="s-line"') + T(hx(h), 170, String(h % 24).padStart(2, '0') + '.00', MID + ' font-size="12" class="t-mut"');
    }).join('') +
    R(hx(4), 28, hx(15) - hx(4), 26, 'rx="8" class="i-pri"') + T(hx(4) + 10, 46, 'Sydney / Tokyo (Asia)', 'font-size="13" ' + B + ' class="t-card"') +
    R(hx(14), 66, hx(23) - hx(14), 26, 'rx="8" class="i-up"') + T(hx(14) + 10, 84, 'London', 'font-size="13" ' + B + ' class="t-card"') +
    R(hx(19), 104, hx(24) - hx(19), 26, 'rx="8" class="i-dn"') + R(hx(0), 104, hx(4) - hx(0), 26, 'rx="8" class="i-dn"') +
    T(hx(19) + 10, 122, 'New York', 'font-size="13" ' + B + ' class="t-card"') + T(hx(0) + 8, 122, 'New York', 'font-size="12" ' + B + ' class="t-card"') +
    T(hx(21), 194, 'overlap', MID + ' font-size="12" ' + B + ' class="t-acc"')),
    'Jam sesi pasar forex (WIB, perkiraan; bisa bergeser ±1 jam). Area kuning = overlap London–New York, waktu paling ramai.');

  // Bid, ask, spread
  F.spread = fig(svg(600, 175, 'Ilustrasi harga bid, ask, dan spread',
    R(60, 20, 200, 90, 'rx="12" class="i-dn"') + T(160, 46, 'BID', MID + ' font-size="14" ' + B + ' class="t-card"') +
    T(160, 78, '1,1000', MID + ' font-size="26" font-weight="800" class="t-card"') + T(160, 99, 'harga Anda menjual', MID + ' font-size="12" class="t-card"') +
    R(340, 20, 200, 90, 'rx="12" class="i-up"') + T(440, 46, 'ASK', MID + ' font-size="14" ' + B + ' class="t-card"') +
    T(440, 78, '1,1002', MID + ' font-size="26" font-weight="800" class="t-card"') + T(440, 99, 'harga Anda membeli', MID + ' font-size="12" class="t-card"') +
    '<path d="M160 122v14h280v-14" fill="none" class="s-acc" stroke-width="3"/>' +
    T(300, 162, 'Spread = 0,0002 = 2 pip (biaya trading)', MID + ' font-size="15" ' + B + ' class="t-acc"')),
    'Saat membeli Anda membayar harga ask, saat menjual Anda menerima harga bid.');

  // Jenis order
  function ord(y, cls, txt) {
    return L(330, y, 620, y, 'class="s-' + cls + '" stroke-width="3" stroke-dasharray="8 6"') + T(336, y - 8, txt, 'font-size="13" ' + B + ' class="t-' + cls + '"');
  }
  F.order = fig(svg(640, 290, 'Posisi jenis-jenis pending order terhadap harga sekarang',
    P('30,220 80,170 120,190 170,120 210,160 260,130 300,150', 'class="s-ink" stroke-width="3" stroke-linejoin="round"') +
    C(300, 150, 6, 'class="i-ink"') + L(300, 150, 620, 150, 'class="s-mut" stroke-width="2"') +
    T(612, 142, 'Harga sekarang', 'text-anchor="end" font-size="13" ' + B) +
    ord(60, 'up', 'Buy Stop — beli saat harga naik menembus') + ord(105, 'dn', 'Sell Limit — jual di harga lebih tinggi') +
    ord(205, 'up', 'Buy Limit — beli di harga lebih murah') + ord(250, 'dn', 'Sell Stop — jual saat harga turun menembus') +
    T(20, 40, 'DI ATAS harga', 'font-size="12" ' + B + ' class="t-mut"') + T(20, 275, 'DI BAWAH harga', 'font-size="12" ' + B + ' class="t-mut"')),
    'Hijau = order beli, merah = order jual. Limit menunggu harga "kembali", Stop menunggu harga "menembus".');

  // Pola candle
  function cell(i, name, mean, cls, body) {
    var cx = 76 + i * 152;
    return body(cx) + T(cx, 196, name, MID + ' font-size="14" ' + B) + T(cx, 216, mean, MID + ' font-size="12" class="t-' + cls + '"');
  }
  F.pola = fig(svg(760, 225, 'Lima pola candlestick dasar',
    cell(0, 'Doji', 'ragu-ragu', 'mut', function (x) { return L(x, 40, x, 160, 'class="s-mut" stroke-width="3"') + R(x - 14, 98, 28, 4, 'class="i-ink"'); }) +
    cell(1, 'Hammer', 'potensi naik', 'up', function (x) { return candle(x, 62, 46, 40, 160, 26); }) +
    cell(2, 'Shooting star', 'potensi turun', 'dn', function (x) { return candle(x, 144, 160, 40, 164, 26); }) +
    cell(3, 'Bullish engulfing', 'potensi naik', 'up', function (x) { return candle(x - 18, 80, 118, 72, 128, 20) + candle(x + 16, 134, 62, 52, 144, 26); }) +
    cell(4, 'Bearish engulfing', 'potensi turun', 'dn', function (x) { return candle(x - 18, 118, 80, 72, 128, 20) + candle(x + 16, 62, 134, 52, 144, 26); })),
    'Pola candle lebih bermakna bila muncul di area support/resistance dan dikonfirmasi candle berikutnya.');

  // Tiga kondisi tren
  var UP = [[20, 140], [60, 100], [85, 120], [130, 70], [155, 90], [200, 40], [225, 55]];
  var DN = UP.map(function (p) { return [p[0], 180 - p[1]]; });
  var SD = [[20, 90], [55, 50], [90, 130], [130, 52], [165, 128], [200, 55], [225, 95]];
  F.tiga = fig(svg(760, 215, 'Contoh uptrend, downtrend, dan sideways',
    [[UP, 's-up', 'Uptrend (HH & HL)'], [DN, 's-dn', 'Downtrend (LH & LL)'], [SD, 's-acc', 'Sideways (mendatar)']].map(function (k, i) {
      var ox = 10 + i * 250;
      return R(ox, 10, 240, 170, 'rx="10" class="i-bg"') + P(pts(k[0], ox, 10), 'class="' + k[1] + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"') +
        T(ox + 120, 205, k[2], MID + ' font-size="14" ' + B);
    }).join('')), 'Tiga kondisi pasar. Bagi pemula, mengikuti arah tren umumnya lebih aman.');

  // Support & resistance
  F.sr = fig(svg(720, 250, 'Grafik support dan resistance',
    R(20, 48, 680, 24, 'class="i-dn" opacity=".18"') + T(30, 40, 'Resistance (atap)', 'font-size="14" ' + B + ' class="t-dn"') +
    R(20, 186, 680, 24, 'class="i-up" opacity=".18"') + T(30, 232, 'Support (lantai)', 'font-size="14" ' + B + ' class="t-up"') +
    P('30,180 90,62 150,196 220,58 290,200 360,64 430,194 500,60 570,190 640,110 690,22', 'class="s-ink" stroke-width="3" stroke-linejoin="round"') +
    [[90, 62], [220, 58], [360, 64], [500, 60], [150, 196], [290, 200], [430, 194], [570, 190]].map(function (p) { return C(p[0], p[1], 6, 'class="i-acc"'); }).join('') +
    T(548, 30, 'tembus ke atas ↗', 'font-size="13" ' + B + ' class="t-acc"')),
    'Titik kuning = harga memantul di zona yang sama. Jika resistance ditembus kuat, zona itu bisa berubah menjadi support.');

  // Moving average
  function ma(lbl) {
    return svg(720, 250, 'Grafik harga dengan dua moving average',
      L(30, 22, 60, 22, 'class="s-mut" stroke-width="3"') + T(66, 27, 'Harga', 'font-size="13"') +
      L(140, 22, 170, 22, 'class="s-acc" stroke-width="4"') + T(176, 27, 'MA pendek', 'font-size="13"') +
      L(280, 22, 310, 22, 'class="s-pri" stroke-width="4"') + T(316, 27, 'MA panjang', 'font-size="13"') +
      P('20,90 60,120 100,110 140,160 180,150 220,190 260,170 300,180 340,140 380,150 420,110 460,120 500,80 540,90 580,60 620,70 660,40 700,50', 'class="s-mut" stroke-width="2"') +
      P('20,100 100,130 180,165 260,180 320,165 380,140 460,115 540,88 620,66 700,48', 'class="s-acc" stroke-width="4" stroke-linejoin="round"') +
      P('20,80 120,110 220,140 320,160 420,150 520,125 620,100 700,82', 'class="s-pri" stroke-width="4" stroke-linejoin="round"') +
      C(338, 158, 16, 'fill="none" class="s-ink" stroke-width="2.5"') +
      (lbl ? L(338, 175, 338, 194, 'class="s-ink" stroke-width="2"') + T(338, 212, 'Golden cross', MID + ' font-size="14" ' + B) : ''));
  }
  F.ma = fig(ma(true), 'MA pendek memotong ke atas MA panjang = golden cross (sinyal naik). Kebalikannya disebut death cross.');

  // RSI
  var RV = [50, 58, 66, 74, 78, 72, 60, 48, 40, 32, 26, 24, 30, 42, 55, 62];
  function rsiPanel(y0) {
    function ry(v) { return y0 + 130 - v * 1.3; }
    return R(20, y0, 680, 130, 'rx="8" class="i-bg"') +
      L(20, ry(70), 700, ry(70), 'class="s-dn" stroke-width="2" stroke-dasharray="6 5"') + T(694, ry(70) - 6, '70 · overbought', 'text-anchor="end" font-size="12" ' + B + ' class="t-dn"') +
      L(20, ry(30), 700, ry(30), 'class="s-up" stroke-width="2" stroke-dasharray="6 5"') + T(694, ry(30) + 16, '30 · oversold', 'text-anchor="end" font-size="12" ' + B + ' class="t-up"') +
      P(RV.map(function (v, i) { return (30 + i * 44) + ',' + ry(v); }).join(' '), 'class="s-pri" stroke-width="3" stroke-linejoin="round"') +
      T(30, y0 + 18, 'RSI', 'font-size="13" ' + B);
  }
  F.rsi = fig(svg(720, 300, 'Grafik harga dan indikator RSI',
    T(30, 18, 'Harga', 'font-size="13" ' + B) +
    P(RV.map(function (v, i) { return (30 + i * 44) + ',' + (150 - v * 1.6); }).join(' '), 'class="s-ink" stroke-width="3" stroke-linejoin="round"') +
    rsiPanel(160) + C(206, 188.6, 8, 'fill="none" class="s-dn" stroke-width="2.5"') + C(514, 258.8, 8, 'fill="none" class="s-up" stroke-width="2.5"')),
    'RSI di atas 70 = jenuh beli (overbought), di bawah 30 = jenuh jual (oversold). Gunakan sebagai konfirmasi, bukan sinyal pasti.');

  // Risk : reward
  function rr(o) {
    var e = 140, top = o.tp ? 40 : e, sl = e + o.h, y0 = o.tp ? 0 : 110, h = o.tp ? 250 : 140, s = '';
    if (o.tp) {
      s += R(110, top, 300, e - top, 'class="i-up" opacity=".2"') + R(110, top, 300, e - top, 'fill="none" class="s-up" stroke-width="2"') +
        T(260, (top + e) / 2 + 5, o.rw, MID + ' font-size="15" ' + B + ' class="t-up"') +
        T(420, top + 5, 'Take profit ' + o.tp, 'font-size="14" ' + B + ' class="t-up"');
    }
    s += R(110, e, 300, o.h, 'class="i-dn" opacity=".2"') + R(110, e, 300, o.h, 'fill="none" class="s-dn" stroke-width="2"') +
      T(260, e + o.h / 2 + 5, o.rk, MID + ' font-size="14" ' + B + ' class="t-dn"') +
      L(90, e, 415, e, 'class="s-ink" stroke-width="3"') + T(420, e + 5, 'Entry ' + o.e, 'font-size="14" ' + B) +
      T(420, sl + 16, 'Stop loss ' + o.sl, 'font-size="14" ' + B + ' class="t-dn"');
    if (o.note) s += T(300, sl + 50, o.note, MID + ' font-size="15" ' + B);
    return svg(600, h, 'Diagram entry, stop loss, dan take profit', s, y0);
  }
  F.rr = fig(rr({ tp: '2.300', e: '2.000', sl: '1.900', rw: 'Reward 300', rk: 'Risk 100', h: 33, note: 'Risk : Reward = 100 : 300 = 1 : 3' }),
    'Kotak merah = kerugian bila stop loss tersentuh. Kotak hijau = potensi untung bila take profit tercapai.');

  // Drawdown
  F.dd = fig(svg(640, 220, 'Perbandingan kerugian dan kenaikan yang dibutuhkan untuk balik modal',
    T(196, 22, 'Rugi', 'text-anchor="end" font-size="13" ' + B + ' class="t-dn"') + T(214, 22, 'Kenaikan untuk balik modal', 'font-size="13" ' + B + ' class="t-up"') +
    L(205, 32, 205, 210, 'class="s-line" stroke-width="2"') +
    [[10, 11], [25, 33], [50, 100], [75, 300]].map(function (d, i) {
      var y = 40 + i * 44, lw = d[0] * 1.6, gw = d[1] * 1.2;
      return R(200 - lw, y, lw, 28, 'rx="5" class="i-dn"') + T(194 - lw, y + 19, '−' + d[0] + '%', 'text-anchor="end" font-size="13" ' + B) +
        R(210, y, gw, 28, 'rx="5" class="i-up"') + T(216 + gw, y + 19, '+' + d[1] + '%', 'font-size="13" ' + B);
    }).join('')), 'Makin besar kerugian, makin berat untuk pulih. Rugi 50% butuh naik 100%.');

  // Emosi trading
  var STK = 'fill="none" class="s-ink" stroke-width="4" stroke-linecap="round"';
  function face(i, cls, parts, name, mean) {
    var cx = 76 + i * 152, cy = 72;
    return C(cx, cy, 46, 'class="' + cls + '"') + parts(cx, cy) +
      T(cx, 146, name, MID + ' font-size="14" ' + B) + T(cx, 166, mean, MID + ' font-size="12" class="t-mut"');
  }
  function eyes(cx, cy, f) { return f(cx - 16, cy - 8) + f(cx + 16, cy - 8); }
  F.emosi = fig(svg(760, 180, 'Lima kondisi emosi dalam trading',
    face(0, 'i-acc', function (x, y) { return eyes(x, y, function (a, b) { return C(a, b, 9, 'class="i-card"') + C(a, b, 4, 'class="i-ink"'); }) + C(x, y + 22, 7, 'class="i-ink"'); }, 'FOMO', 'takut ketinggalan') +
    face(1, 'i-dn', function (x, y) {
      return '<path d="M' + (x - 28) + ' ' + (y - 24) + 'l18 9M' + (x + 28) + ' ' + (y - 24) + 'l-18 9" ' + STK + '/>' +
        eyes(x, y, function (a, b) { return C(a, b, 4, 'class="i-ink"'); }) + '<path d="M' + (x - 15) + ' ' + (y + 26) + 'q15 -12 30 0" ' + STK + '/>';
    }, 'Revenge trading', 'balas dendam') +
    face(2, 'i-acc', function (x, y) {
      return eyes(x, y, function (a, b) { return '<path d="M' + (a - 5) + ' ' + (b - 5) + 'l10 10m0 -10l-10 10" ' + STK + '/>'; }) +
        '<path d="M' + (x - 16) + ' ' + (y + 22) + 'q4 -6 8 0t8 0t8 0t8 0" ' + STK + '/>';
    }, 'Overtrading', 'terlalu sering') +
    face(3, 'i-acc', function (x, y) {
      return eyes(x, y, function (a, b) { return T(a, b + 8, '$', MID + ' font-size="22" font-weight="800"'); }) + '<path d="M' + (x - 20) + ' ' + (y + 12) + 'q20 24 40 0z" class="i-ink"/>';
    }, 'Serakah', 'tak pernah cukup') +
    face(4, 'i-up', function (x, y) {
      return eyes(x, y, function (a, b) { return '<path d="M' + (a - 7) + ' ' + b + 'q7 6 14 0" ' + STK + '/>'; }) + '<path d="M' + (x - 16) + ' ' + (y + 14) + 'q16 14 32 0" ' + STK + '/>';
    }, 'Disiplin ✓', 'ikuti rencana')),
    'Empat emosi pertama adalah "musuh dari dalam". Tujuan kita: tetap di kondisi terakhir.');

  // Trading plan & jurnal
  var COLS = [350, 430, 520, 580, 645];
  F.plan = fig(svg(720, 240, 'Checklist trading plan dan contoh jurnal trading',
    R(20, 22, 270, 208, 'rx="10" class="i-pri"') + R(32, 40, 246, 178, 'rx="6" class="i-card"') + R(115, 12, 80, 22, 'rx="6" class="i-mut"') +
    ['Tujuan & modal', 'Instrumen & waktu', 'Aturan entry', 'Aturan exit (SL/TP)', 'Manajemen risiko'].map(function (t, i) {
      var y = 72 + i * 32;
      return R(46, y - 14, 18, 18, 'rx="4" class="i-up"') + '<path d="M50 ' + (y - 5) + 'l4 4 7-8" fill="none" class="s-card" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + T(74, y, t, 'font-size="14"');
    }).join('') +
    R(330, 22, 375, 32, 'rx="6" class="i-pri"') +
    ['Tanggal', 'Pair', 'Arah', 'Hasil', 'Emosi'].map(function (t, i) { return T(COLS[i], 43, t, 'font-size="13" ' + B + ' class="t-card"'); }).join('') +
    [['02/12', 'XAUUSD', 'Buy', '+1,5R', 'tenang', 'up'], ['03/12', 'EURUSD', 'Sell', '−1R', 'ragu', 'dn'], ['05/12', 'XAUUSD', 'Buy', '+2R', 'tenang', 'up'], ['06/12', 'XAUUSD', 'Sell', '−1R', 'FOMO', 'dn']].map(function (r, i) {
      var y = 54 + i * 36;
      return (i % 2 ? R(330, y, 375, 36, 'class="i-bg"') : '') + r.slice(0, 5).map(function (t, j) {
        return T(COLS[j], y + 23, t, 'font-size="13"' + (j === 3 ? ' ' + B + ' class="t-' + r[5] + '"' : ''));
      }).join('');
    }).join('') +
    T(330, 222, 'Pola terlihat: rugi terjadi saat ragu & FOMO', 'font-size="13" ' + B + ' class="t-acc"')),
    'Kiri: isi minimal trading plan. Kanan: contoh jurnal sederhana — catat juga emosi Anda.');

  // Legalitas & tanda bahaya
  F.aman = fig(svg(720, 230, 'Ciri platform legal dan tanda bahaya investasi bodong',
    '<path d="M120 16l60 22v42c0 42-27 70-60 84c-33-14-60-42-60-84v-42z" class="i-up"/>' +
    '<path d="M94 88l18 18 36-40" fill="none" class="s-card" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(120, 192, 'Cek izin resmi', MID + ' font-size="15" ' + B) + T(120, 212, 'OJK · Bappebti', MID + ' font-size="13" class="t-mut"') +
    T(270, 30, 'Tanda bahaya:', 'font-size="15" ' + B + ' class="t-dn"') +
    ['Janji untung pasti & tetap tinggi', 'Transfer ke rekening pribadi', 'Bonus dari merekrut anggota', 'Didesak segera setor dana'].map(function (t, i) {
      var y = 70 + i * 44;
      return L(276, y - 22, 276, y + 6, 'class="s-ink" stroke-width="2.5"') + '<path d="M277 ' + (y - 22) + 'h20l-6 7 6 7h-20z" class="i-dn"/>' + T(310, y, t, 'font-size="15"');
    }).join('')),
    'Hijau: langkah aman. Merah: tanda bahaya — jika ada satu saja, berhenti dan cek dulu.');

  /* ---------- Pasang gambar ke materi ---------- */
  function sisip(id, anchor, html, after) {
    var m = MATERI.find(function (x) { return x.id === id; });
    if (!m || m.isi.indexOf(anchor) < 0) return;
    m.isi = m.isi.replace(anchor, after ? anchor + html : html + anchor);
  }
  sisip('dasar', '<div class="box"><strong>Tips mentor:</strong> Pilih gaya', F.gaya);
  sisip('pasar', '<div class="box"><strong>Overlap London', F.sesi);
  sisip('istilah', '<h3>Leverage & Margin</h3>', F.spread);
  sisip('istilah', '<h3>Jenis order</h3>', F.order, true);
  sisip('candle', '<h3>Pola candle dasar</h3>', F.pola, true);
  sisip('trend', '<p>Pepatah populer', F.tiga);
  sisip('trend', '<div class="box"><strong>Cara praktis', F.sr);
  sisip('indikator', '<h3>RSI (Relative Strength Index)</h3>', F.ma);
  sisip('indikator', '<h3>MACD</h3>', F.rsi);
  sisip('risiko', '<p>Dengan RR 1:2', F.rr);
  sisip('risiko', '<h3>4. Bahaya drawdown besar</h3>', F.dd, true);
  sisip('psikologi', '<h3>Cara menjaga disiplin</h3>', F.emosi);
  sisip('plan', '<h3>Akun demo</h3>', F.plan);
  sisip('aman', '<div class="box danger"><strong>Prinsip sederhana', F.aman);

  var ARAH = { dasar: -7, pasar: 0, istilah: -4, candle: -6, trend: -9, indikator: 3, risiko: -5, psikologi: 0, plan: -6, aman: -3 };
  MATERI.forEach(function (m, i) {
    if (ICON[m.id]) m.isi = '<div class="banner">' + banner(m.id, 17 + i * 31, ARAH[m.id] || 0) + '</div>' + m.isi;
  });

  /* ---------- Gambar di contoh soal (tanpa membocorkan jawaban) ---------- */
  var GC = {
    c1: rr({ e: 'Rp1.000', sl: 'Rp950', rk: 'risiko per lembar = ?', h: 50 }),
    c2: rr({ tp: '2.300', e: '2.000', sl: '1.900', rw: 'reward = ?', rk: 'risk = ?', h: 33 }),
    c3: svg(600, 190, 'Tiga transaksi dengan hasil +2R, −1R, −1R',
      L(40, 110, 420, 110, 'class="s-mut" stroke-width="2"') +
      R(70, 30, 70, 80, 'rx="6" class="i-up"') + T(105, 22, '+2R', MID + ' font-size="15" ' + B + ' class="t-up"') + T(105, 130, 'Trade 1', MID + ' font-size="12" class="t-mut"') +
      R(190, 110, 70, 40, 'rx="6" class="i-dn"') + T(225, 170, '−1R', MID + ' font-size="15" ' + B + ' class="t-dn"') + T(225, 100, 'Trade 2', MID + ' font-size="12" class="t-mut"') +
      R(310, 110, 70, 40, 'rx="6" class="i-dn"') + T(345, 170, '−1R', MID + ' font-size="15" ' + B + ' class="t-dn"') + T(345, 100, 'Trade 3', MID + ' font-size="12" class="t-mut"') +
      R(450, 70, 130, 60, 'rx="10" class="i-bg"') + T(515, 94, 'Total', MID + ' font-size="13" class="t-mut"') + T(515, 118, '= ? R', MID + ' font-size="18" font-weight="800"')),
    c6: svg(600, 200, 'Margin kecil mengendalikan posisi besar dengan leverage',
      R(30, 120, 60, 60, 'rx="8" class="i-acc"') + T(60, 110, 'Margin', MID + ' font-size="13" ' + B) + T(60, 158, '?', MID + ' font-size="24" font-weight="800" class="t-card"') +
      '<path d="M104 150h70M166 142l10 8-10 8" fill="none" class="s-ink" stroke-width="3"/>' + T(140, 138, '× 100', MID + ' font-size="14" ' + B + ' class="t-acc"') +
      R(200, 20, 380, 160, 'rx="12" class="i-pri"') + T(390, 86, 'Posisi 1 lot EUR/USD', MID + ' font-size="16" ' + B + ' class="t-card"') +
      T(390, 122, '100.000 EUR × 1,1000', MID + ' font-size="18" font-weight="800" class="t-card"') + T(390, 152, 'leverage 1:100', MID + ' font-size="13" class="t-card"')),
    c7: svg(600, 225, 'Modal turun dari 20 juta ke 10 juta dan harus kembali ke 20 juta',
      L(40, 200, 560, 200, 'class="s-mut" stroke-width="2"') +
      R(80, 40, 100, 160, 'rx="6" class="i-pri"') + T(130, 30, 'Awal: 20 jt', MID + ' font-size="14" ' + B) +
      R(250, 120, 100, 80, 'rx="6" class="i-dn"') + T(300, 110, 'Sekarang: 10 jt', MID + ' font-size="14" ' + B) + T(300, 167, '−50%', MID + ' font-size="16" font-weight="800" class="t-card"') +
      R(420, 40, 100, 160, 'rx="6" fill="none" class="s-up" stroke-width="3" stroke-dasharray="8 6"') + T(470, 30, 'Target: 20 jt', MID + ' font-size="14" ' + B) +
      T(470, 128, 'naik ?%', MID + ' font-size="16" font-weight="800" class="t-up"') +
      '<path d="M352 116q30 -64 62 -70" fill="none" class="s-acc" stroke-width="3" stroke-dasharray="5 5"/>')
  };
  CONTOH.forEach(function (c) { if (GC[c.id]) c.soal += inl(GC[c.id]); });

  /* ---------- Soal latihan bergambar ---------- */
  var q41 = svg(280, 210, 'Candle bullish dengan titik 1, 2, 3, 4',
    candle(120, 150, 60, 22, 188, 44) +
    [['1', 22, 124], ['2', 60, 146], ['3', 150, 146], ['4', 188, 124]].map(function (p) {
      return L(p[2], p[1], 198, p[1], 'class="s-mut" stroke-width="1.5" stroke-dasharray="3 3"') + C(214, p[1], 13, 'class="i-acc"') +
        T(214, p[1] + 5, p[0], MID + ' font-size="14" font-weight="800" class="t-card"');
    }).join(''));
  var q42 = svg(240, 190, 'Rangkaian candle turun diakhiri satu pola candle',
    series(30, 36, [[40, 62, 34, 68], [60, 84, 54, 90], [82, 104, 76, 110], [102, 122, 96, 128]], 20) + candle(174, 124, 112, 108, 176, 22));
  var q43 = svg(260, 170, 'Rangkaian candle naik diakhiri dua candle',
    series(30, 38, [[140, 118, 112, 146], [120, 98, 92, 126], [100, 80, 74, 106]], 20) + candle(144, 84, 66, 60, 90, 18) + candle(186, 60, 128, 52, 136, 28));
  var q44 = svg(320, 170, 'Grafik harga yang memantul di satu garis',
    L(10, 132, 310, 132, 'class="s-acc" stroke-width="4" stroke-dasharray="10 6"') +
    P('20,40 65,128 105,70 145,130 185,58 225,128 265,52 305,28', 'class="s-ink" stroke-width="3" stroke-linejoin="round"'));
  var q45 = svg(320, 170, 'Grafik pergerakan harga zig-zag',
    P('20,150 70,104 100,126 150,76 180,98 230,46 260,66 305,22', 'class="s-pri" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'));
  var q46 = rr({ tp: '1.150', e: '1.000', sl: '950', rw: 'Reward', rk: 'Risk', h: 33 });
  var q48 = svg(720, 150, 'Indikator RSI', rsiPanel(10) + C(206, 38.6, 8, 'fill="none" class="s-ink" stroke-width="2.5"'));

  SOAL.push(
    { id: 41, t: "candle", q: "Perhatikan candle bullish pada gambar. Titik nomor berapa yang menunjukkan harga penutupan (close)?" + inl(q41), o: ["Titik 1", "Titik 2", "Titik 3", "Titik 4"], a: 1, p: "Pada candle bullish, close berada di ujung atas badan (titik 2). Titik 1 = high, titik 3 = open, titik 4 = low." },
    { id: 42, t: "candle", q: "Candle terakhir muncul setelah rangkaian candle turun. Pola candle terakhir ini disebut…" + inl(q42), o: ["Hammer", "Shooting star", "Doji", "Bearish engulfing"], a: 0, p: "Badan kecil di atas dengan sumbu bawah panjang setelah tren turun adalah hammer — tanda potensi pembalikan naik yang tetap perlu konfirmasi." },
    { id: 43, t: "candle", q: "Setelah tren naik, dua candle terakhir pada gambar membentuk pola…" + inl(q43), o: ["Bullish engulfing", "Bearish engulfing", "Hammer", "Doji"], a: 1, p: "Candle merah besar menelan seluruh badan candle hijau sebelumnya setelah tren naik → bearish engulfing, potensi turun." },
    { id: 44, t: "trend", q: "Garis putus-putus pada gambar, tempat harga berkali-kali memantul naik, disebut…" + inl(q44), o: ["Resistance", "Support", "Trendline turun", "Moving average"], a: 1, p: "Area di bawah harga yang berkali-kali menahan penurunan disebut support (lantai)." },
    { id: 45, t: "trend", q: "Pola pergerakan harga pada gambar menunjukkan kondisi…" + inl(q45), o: ["Downtrend", "Sideways", "Uptrend", "Tidak bisa ditentukan"], a: 2, p: "Puncak dan lembah terus naik (higher high dan higher low), jadi harga sedang uptrend." },
    { id: 46, t: "risiko", q: "Berdasarkan gambar, berapa rasio risk : reward posisi tersebut?" + inl(q46), o: ["1 : 1", "1 : 2", "1 : 3", "3 : 1"], a: 2, p: "Risiko = 1.000 − 950 = 50. Reward = 1.150 − 1.000 = 150. Jadi 50 : 150 = 1 : 3." },
    { id: 47, t: "indikator", q: "Pada gambar, MA pendek memotong ke atas MA panjang (di dalam lingkaran). Sinyal ini disebut…" + inl(ma(false)), o: ["Death cross", "Golden cross", "Overbought", "Margin call"], a: 1, p: "MA periode pendek yang memotong ke atas MA periode panjang disebut golden cross, sinyal potensi naik." },
    { id: 48, t: "indikator", q: "Pada titik yang dilingkari, garis RSI berada di atas level 70. Kondisi ini sering disebut…" + inl(q48), o: ["Oversold", "Overbought", "Sideways", "Breakout"], a: 1, p: "RSI di atas 70 disebut overbought (jenuh beli). Dalam tren kuat RSI bisa bertahan lama di sana, jadi gunakan sebagai konfirmasi." }
  );

  /* ---------- Hiasan beranda & daftar materi ---------- */
  var HERO = '<svg viewBox="0 0 420 260" role="img" aria-label="Ilustrasi grafik naik">' +
    [60, 120, 180, 240].map(function (y) { return '<line x1="0" y1="' + y + '" x2="420" y2="' + y + '" stroke="#ffffff" stroke-opacity=".12"/>'; }).join('') +
    [[40, 200, 180, 170, 210], [80, 182, 196, 172, 206], [120, 190, 160, 150, 198], [160, 162, 140, 128, 170], [200, 142, 152, 132, 160],
     [240, 150, 116, 104, 158], [280, 118, 96, 84, 126], [320, 98, 108, 88, 116], [360, 104, 66, 52, 112], [400, 70, 44, 30, 78]].map(function (c) {
      var col = c[2] < c[1] ? '#ffffff' : '#fbbf24';
      return '<line x1="' + c[0] + '" y1="' + c[3] + '" x2="' + c[0] + '" y2="' + c[4] + '" stroke="' + col + '" stroke-width="2"/>' +
        '<rect x="' + (c[0] - 9) + '" y="' + Math.min(c[1], c[2]) + '" width="18" height="' + Math.abs(c[1] - c[2]) + '" rx="2" fill="' + col + '"/>';
    }).join('') +
    '<path d="M30 236L170 150L230 170L390 40" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M362 38H392V68" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function hias() {
    var app = document.getElementById('app');
    if (!app) return;
    var h = app.querySelector('.hero');
    if (h && !h.querySelector('.hero-ill')) h.insertAdjacentHTML('beforeend', '<div class="hero-ill" aria-hidden="true">' + HERO + '</div>');
    app.querySelectorAll('a.mod').forEach(function (a) {
      if (a.querySelector('.mod-ico')) return;
      var id = (a.getAttribute('href') || '').split('/').pop();
      if (ICON[id]) a.insertAdjacentHTML('beforeend', '<span class="mod-ico" aria-hidden="true"><svg class="ill" viewBox="0 0 100 100">' + ICON[id] + '</svg></span>');
    });
  }
  var appEl = document.getElementById('app');
  if (appEl) new MutationObserver(hias).observe(appEl, { childList: true });
})();
