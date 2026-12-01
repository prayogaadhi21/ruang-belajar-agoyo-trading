/* =========================================================
   Ruang Belajar Agoyo Trading — LOGIKA APLIKASI
   Tanpa server, tanpa API. Progres disimpan di localStorage.
   ========================================================= */
(function () {
  "use strict";

  const KEY = "rbat_progress_v1";
  const $app = document.getElementById("app");
  const TOPIK = Object.fromEntries(MATERI.map(m => [m.id, m.judul]));
  const SOAL_BY_ID = Object.fromEntries(SOAL.map(s => [s.id, s]));
  const HURUF = ["A", "B", "C", "D", "E"];

  /* ---------- Penyimpanan ---------- */
  function defaultState() {
    return { done: {}, examples: {}, history: [], wrong: {}, session: null, result: null };
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) { /* abaikan */ }
    return defaultState();
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast("Progres tidak bisa disimpan di perangkat ini"); }
  }

  /* ---------- Utilitas ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtDate(ts) {
    return new Date(ts).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }
  function fmtDur(ms) {
    const s = Math.round(ms / 1000), m = Math.floor(s / 60);
    return m ? `${m} mnt ${s % 60} dtk` : `${s} dtk`;
  }
  function predikat(n) {
    if (n >= 90) return ["Sangat Baik", "ok", "Luar biasa! Pemahaman Anda sudah kuat. Pertahankan dengan latihan berkala."];
    if (n >= 75) return ["Baik", "ok", "Bagus! Tinggal memoles beberapa topik yang masih keliru."];
    if (n >= 60) return ["Cukup", "warn", "Sudah ada dasar. Baca ulang materi pada topik yang nilainya rendah, lalu ulangi soal yang salah."];
    return ["Perlu Belajar Lagi", "no", "Tidak apa-apa, ini bagian dari proses. Pelajari kembali materinya pelan-pelan, lalu coba lagi."];
  }
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  function confirmBox(title, text, yesLabel) {
    return new Promise(resolve => {
      const m = document.getElementById("modal");
      document.getElementById("modal-title").textContent = title;
      document.getElementById("modal-text").textContent = text;
      const yes = document.getElementById("modal-yes"), no = document.getElementById("modal-no");
      yes.textContent = yesLabel || "Ya, lanjutkan";
      m.hidden = false; yes.focus();
      const close = v => { m.hidden = true; yes.onclick = no.onclick = m.onclick = null; document.removeEventListener("keydown", esc); resolve(v); };
      const esc = e => { if (e.key === "Escape") close(false); };
      yes.onclick = () => close(true);
      no.onclick = () => close(false);
      m.onclick = e => { if (e.target === m) close(false); };
      document.addEventListener("keydown", esc);
    });
  }
  function stats() {
    const done = MATERI.filter(m => S.done[m.id]).length;
    const h = S.history;
    const best = h.length ? Math.max(...h.map(x => x.score)) : 0;
    const avg = h.length ? Math.round(h.reduce((a, x) => a + x.score, 0) / h.length) : 0;
    return { done, total: MATERI.length, pct: Math.round(done / MATERI.length * 100), sesi: h.length, best, avg, wrong: Object.keys(S.wrong).length };
  }

  /* ---------- Router ---------- */
  function route() {
    const parts = (location.hash || "#/beranda").replace(/^#\/?/, "").split("/");
    const page = parts[0] || "beranda";
    document.querySelectorAll("[data-nav]").forEach(a => {
      const nav = a.dataset.nav;
      a.classList.toggle("active", nav === page || (nav === "latihan" && (page === "kuis" || page === "hasil")));
    });
    const views = { beranda: viewHome, materi: viewMateri, contoh: viewContoh, latihan: viewLatihan, kuis: viewKuis, hasil: viewHasil, riwayat: viewRiwayat };
    (views[page] || viewHome)(parts[1]);
    window.scrollTo(0, 0);
    $app.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", route);
  function go(h) { if (location.hash === h) route(); else location.hash = h; }

  /* ---------- BERANDA ---------- */
  function viewHome() {
    const st = stats();
    const next = MATERI.find(m => !S.done[m.id]);
    const unfinished = S.session && !S.session.finished;
    $app.innerHTML = `
      <section class="card hero">
        <h1>Selamat datang di Ruang Belajar Agoyo Trading</h1>
        <p>Belajar trading dari nol secara mandiri: pahami materi, ikuti contoh soal langkah demi langkah, lalu uji pemahaman dengan latihan yang dikoreksi otomatis.</p>
        <div class="row">
          ${unfinished ? `<a class="btn" href="#/kuis">▶ Lanjutkan latihan (${S.session.items.length} soal)</a>` :
            next ? `<a class="btn" href="#/materi/${next.id}">▶ ${st.done ? "Lanjutkan" : "Mulai"}: ${next.judul}</a>` :
            `<a class="btn" href="#/latihan">▶ Mulai latihan</a>`}
          <a class="btn ghost" href="#/latihan">Langsung latihan soal</a>
        </div>
      </section>

      <section class="grid g4">
        <div class="card stat"><div class="num">${st.done}/${st.total}</div><div class="lbl">Materi selesai</div></div>
        <div class="card stat"><div class="num">${st.sesi}</div><div class="lbl">Latihan dikerjakan</div></div>
        <div class="card stat"><div class="num">${st.best}</div><div class="lbl">Nilai terbaik</div></div>
        <div class="card stat"><div class="num">${st.avg}</div><div class="lbl">Rata-rata nilai</div></div>
      </section>

      <section class="card">
        <div class="row between"><h2>Progres materi</h2><span class="chip">${st.pct}%</span></div>
        <div class="bar" aria-label="Progres materi ${st.pct}%"><span style="width:${st.pct}%"></span></div>
        ${st.wrong ? `<p class="mt">Ada <strong>${st.wrong} soal</strong> yang pernah Anda jawab salah. <a href="#/latihan">Latih ulang sekarang →</a></p>` : ""}
      </section>

      <section class="card">
        <h2>Alur belajar yang disarankan</h2>
        <ol class="lesson" style="padding-left:1.3em;margin:0">
          <li><strong>Baca materi</strong> berurutan, tandai selesai setiap modul.</li>
          <li><strong>Pelajari contoh soal</strong> dan buka pembahasan satu langkah demi satu langkah. Coba hitung sendiri dulu sebelum membuka langkah berikutnya.</li>
          <li><strong>Kerjakan latihan</strong> 10 soal dulu, lalu naik ke 20 dan 30 soal.</li>
          <li><strong>Ulangi soal yang salah</strong> sampai semuanya terjawab benar.</li>
          <li>Setelah nilai stabil di atas 80, lanjut praktik di <strong>akun demo</strong> dengan trading plan tertulis.</li>
        </ol>
      </section>`;
  }

  /* ---------- MATERI ---------- */
  function viewMateri(id) {
    if (id) return viewModul(id);
    const st = stats();
    $app.innerHTML = `
      <div class="row between"><h1>Materi Belajar</h1><span class="chip">${st.done}/${st.total} selesai</span></div>
      <p class="muted">Pelajari secara berurutan. Total ±${MATERI.reduce((a, m) => a + m.durasi, 0)} menit membaca.</p>
      <div class="grid">
        ${MATERI.map((m, i) => `
          <a class="card link mod ${S.done[m.id] ? "done" : ""}" href="#/materi/${m.id}">
            <div class="no">${S.done[m.id] ? "✓" : i + 1}</div>
            <div><h3>${m.judul}</h3><p class="muted small" style="margin:0">${m.ringkas} · ±${m.durasi} menit</p></div>
          </a>`).join("")}
      </div>`;
  }
  function viewModul(id) {
    const i = MATERI.findIndex(m => m.id === id);
    if (i < 0) return go("#/materi");
    const m = MATERI[i], prev = MATERI[i - 1], next = MATERI[i + 1];
    const nSoal = SOAL.filter(s => s.t === m.id).length;
    $app.innerHTML = `
      <p class="small"><a href="#/materi">← Semua materi</a> · Modul ${i + 1} dari ${MATERI.length}</p>
      <article class="card lesson">
        <h1>${m.judul}</h1>
        <p class="muted small">⏱ ±${m.durasi} menit membaca</p>
        ${m.isi}
      </article>
      <div class="card">
        <div class="row between">
          <button class="btn ${S.done[m.id] ? "ghost" : ""}" id="mark">${S.done[m.id] ? "✓ Sudah selesai (batalkan)" : "Tandai materi selesai"}</button>
          ${nSoal ? `<button class="btn accent" id="quizTopic">📝 Latihan topik ini (${nSoal} soal)</button>` : ""}
        </div>
        <div class="row between mt">
          ${prev ? `<a class="btn ghost sm" href="#/materi/${prev.id}">← ${prev.judul}</a>` : "<span></span>"}
          ${next ? `<a class="btn ghost sm" href="#/materi/${next.id}">${next.judul} →</a>` : `<a class="btn sm" href="#/contoh">Lanjut ke Contoh Soal →</a>`}
        </div>
      </div>`;
    document.getElementById("mark").onclick = () => {
      if (S.done[m.id]) delete S.done[m.id]; else { S.done[m.id] = Date.now(); toast("Materi ditandai selesai ✓"); }
      save();
      if (S.done[m.id] && next) go(`#/materi/${next.id}`); else viewModul(id);
    };
    const qt = document.getElementById("quizTopic");
    if (qt) qt.onclick = () => startQuiz(SOAL.filter(s => s.t === m.id).map(s => s.id), `Topik: ${m.judul}`);
  }

  /* ---------- CONTOH SOAL ---------- */
  const shownSteps = {};
  function viewContoh() {
    $app.innerHTML = `
      <h1>Contoh Soal & Pembahasan</h1>
      <p class="muted">Coba kerjakan sendiri dulu, lalu buka pembahasan <strong>satu langkah demi satu langkah</strong>. Cara ini melatih Anda berpikir, bukan sekadar menghafal jawaban.</p>
      ${CONTOH.map((c, i) => `
        <section class="card" id="${c.id}">
          <div class="row between">
            <span class="chip">${TOPIK[c.topik]}</span>
            ${S.examples[c.id] ? `<span class="chip ok">✓ Dipahami</span>` : ""}
          </div>
          <h3 class="mt">Contoh ${i + 1}: ${c.judul}</h3>
          <p>${c.soal}</p>
          <ol class="steps" id="st-${c.id}"></ol>
          <div id="ans-${c.id}"></div>
          <div class="row mt" id="ctl-${c.id}"></div>
        </section>`).join("")}`;
    CONTOH.forEach(c => renderSteps(c));
  }
  function renderSteps(c) {
    const n = shownSteps[c.id] || 0, total = c.langkah.length;
    document.getElementById(`st-${c.id}`).innerHTML = c.langkah.slice(0, n).map(l => `<li>${l}</li>`).join("");
    document.getElementById(`ans-${c.id}`).innerHTML = n > total ? `<div class="answer">✅ Jawaban: ${c.jawaban}</div>` : "";
    const ctl = document.getElementById(`ctl-${c.id}`);
    if (n <= total) {
      ctl.innerHTML = `
        <button class="btn sm" data-a="next">${n === 0 ? "Lihat langkah 1" : n < total ? `Langkah berikutnya (${n + 1}/${total})` : "Lihat jawaban akhir"}</button>
        <button class="btn ghost sm" data-a="all">Tampilkan semua</button>`;
    } else {
      ctl.innerHTML = `
        <button class="btn sm ${S.examples[c.id] ? "ghost" : ""}" data-a="ok">${S.examples[c.id] ? "✓ Sudah dipahami" : "Saya sudah paham"}</button>
        <button class="btn ghost sm" data-a="reset">Sembunyikan & coba lagi</button>`;
    }
    ctl.onclick = e => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "next") shownSteps[c.id] = n + 1;
      if (a === "all") shownSteps[c.id] = total + 1;
      if (a === "reset") shownSteps[c.id] = 0;
      if (a === "ok") { S.examples[c.id] = Date.now(); save(); toast("Tercatat ✓"); }
      renderSteps(c);
      if (a === "ok") { const sec = document.getElementById(c.id); const chip = sec.querySelector(".chip.ok"); if (!chip) sec.querySelector(".row").insertAdjacentHTML("beforeend", `<span class="chip ok">✓ Dipahami</span>`); }
    };
  }

  /* ---------- LATIHAN: PENGATURAN ---------- */
  function viewLatihan() {
    const st = stats();
    const unfinished = S.session && !S.session.finished;
    $app.innerHTML = `
      <h1>Latihan Soal</h1>
      <p class="muted">Bank soal berisi <strong>${SOAL.length} soal</strong>. Urutan soal dan pilihan jawaban diacak setiap sesi.</p>
      ${unfinished ? `
        <div class="card" style="border-color:var(--accent)">
          <div class="row between"><div><strong>Ada latihan yang belum selesai</strong><br><span class="muted small">${S.session.label} · ${S.session.answers.filter(x => x !== null).length}/${S.session.items.length} dijawab</span></div>
          <a class="btn accent" href="#/kuis">Lanjutkan</a></div>
        </div>` : ""}
      <form class="card" id="setup">
        <h2>Mulai sesi baru</h2>
        <p><strong>1. Pilih jumlah soal</strong></p>
        <div class="choice-group" role="radiogroup">
          ${[10, 20, 30].map((n, i) => `<label><input type="radio" name="n" value="${n}" ${i === 0 ? "checked" : ""}><span>${n}<small>±${Math.round(n * 1.2)} menit</small></span></label>`).join("")}
        </div>
        <p class="mt"><strong>2. Pilih topik</strong></p>
        <select name="t" aria-label="Topik">
          <option value="">Semua topik (campuran)</option>
          ${MATERI.filter(m => SOAL.some(s => s.t === m.id)).map(m => `<option value="${m.id}">${m.judul} (${SOAL.filter(s => s.t === m.id).length} soal)</option>`).join("")}
        </select>
        <p class="muted small mt">Jika jumlah soal di topik terpilih lebih sedikit, semua soal topik itu akan dipakai.</p>
        <button class="btn mt" type="submit">Mulai latihan →</button>
      </form>
      <div class="card">
        <h2>Ulangi soal yang pernah salah</h2>
        ${st.wrong ? `<p>Ada <strong>${st.wrong} soal</strong> yang belum Anda kuasai. Soal akan hilang dari daftar ini setelah Anda menjawabnya dengan benar.</p>
          <button class="btn accent" id="retryAll">Latih ${Math.min(st.wrong, 30)} soal yang salah</button>` :
          `<p class="muted" style="margin:0">Belum ada. Soal yang Anda jawab salah akan dikumpulkan di sini secara otomatis.</p>`}
      </div>
      <p class="muted small hide-m">Tips: saat mengerjakan, gunakan tombol <span class="kbd">A</span>–<span class="kbd">D</span> untuk memilih jawaban dan <span class="kbd">←</span> <span class="kbd">→</span> untuk berpindah soal.</p>`;

    document.getElementById("setup").onsubmit = async e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const n = +fd.get("n"), t = fd.get("t");
      if (unfinished && !(await confirmBox("Mulai sesi baru?", "Latihan yang belum selesai akan dibuang.", "Mulai baru"))) return;
      const pool = shuffle(SOAL.filter(s => !t || s.t === t)).slice(0, n).map(s => s.id);
      startQuiz(pool, t ? `Topik: ${TOPIK[t]}` : `Campuran ${pool.length} soal`);
    };
    const r = document.getElementById("retryAll");
    if (r) r.onclick = async () => {
      if (unfinished && !(await confirmBox("Mulai sesi baru?", "Latihan yang belum selesai akan dibuang.", "Mulai baru"))) return;
      const ids = shuffle(Object.keys(S.wrong).map(Number).filter(id => SOAL_BY_ID[id])).slice(0, 30);
      startQuiz(ids, "Ulang soal yang pernah salah");
    };
  }

  function startQuiz(ids, label) {
    if (!ids.length) return toast("Tidak ada soal untuk dikerjakan");
    S.session = {
      label, start: Date.now(), cur: 0, finished: false,
      items: shuffle(ids).map(id => ({ id, order: shuffle(SOAL_BY_ID[id].o.map((_, i) => i)) })),
      answers: ids.map(() => null)
    };
    save();
    go("#/kuis");
  }

  /* ---------- LATIHAN: MENGERJAKAN ---------- */
  function viewKuis() {
    const ss = S.session;
    if (!ss || ss.finished) return go("#/latihan");
    const total = ss.items.length, it = ss.items[ss.cur], q = SOAL_BY_ID[it.id];
    const answered = ss.answers.filter(x => x !== null).length;
    $app.innerHTML = `
      <div class="card">
        <div class="qhead">
          <strong>Soal ${ss.cur + 1} dari ${total}</strong>
          <span class="chip">${TOPIK[q.t]}</span>
        </div>
        <div class="bar"><span style="width:${answered / total * 100}%"></span></div>
        <p class="muted small" style="margin-top:6px">${answered} dari ${total} soal sudah dijawab · ${ss.label}</p>
        <p class="qtext" id="qtext">${q.q}</p>
        <div class="opts" role="radiogroup" aria-labelledby="qtext">
          ${it.order.map((oi, k) => `
            <button class="opt ${ss.answers[ss.cur] === oi ? "sel" : ""}" role="radio" aria-checked="${ss.answers[ss.cur] === oi}" data-oi="${oi}">
              <span class="key">${HURUF[k]}</span><span>${q.o[oi]}</span>
            </button>`).join("")}
        </div>
        <div class="qnav">
          <button class="btn ghost" id="prev" ${ss.cur === 0 ? "disabled" : ""}>← Sebelumnya</button>
          ${ss.cur < total - 1 ? `<button class="btn" id="next">Berikutnya →</button>` : `<button class="btn accent" id="finish">Selesai & koreksi ✓</button>`}
        </div>
      </div>
      <div class="card">
        <div class="row between"><h3 style="margin:0">Navigasi soal</h3><button class="btn ghost sm" id="finish2">Selesai & koreksi</button></div>
        <div class="qmap mt">${ss.items.map((_, i) => `<button class="${ss.answers[i] !== null ? "ans" : ""} ${i === ss.cur ? "cur" : ""}" data-go="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join("")}</div>
      </div>`;

    $app.querySelector(".opts").onclick = e => {
      const b = e.target.closest(".opt"); if (!b) return;
      ss.answers[ss.cur] = +b.dataset.oi; save();
      viewKuis();
    };
    const move = d => { const n = ss.cur + d; if (n >= 0 && n < total) { ss.cur = n; save(); viewKuis(); } };
    document.getElementById("prev").onclick = () => move(-1);
    const nx = document.getElementById("next"); if (nx) nx.onclick = () => move(1);
    const fin = document.getElementById("finish"); if (fin) fin.onclick = finishQuiz;
    document.getElementById("finish2").onclick = finishQuiz;
    $app.querySelector(".qmap").onclick = e => { const g = e.target.dataset.go; if (g !== undefined) { ss.cur = +g; save(); viewKuis(); } };
  }

  document.addEventListener("keydown", e => {
    if (!location.hash.startsWith("#/kuis") || !document.getElementById("modal").hidden) return;
    if (e.target.matches("input,select,textarea")) return;
    const ss = S.session; if (!ss || ss.finished) return;
    const k = e.key.toUpperCase(), idx = HURUF.indexOf(k);
    if (idx > -1 && idx < ss.items[ss.cur].order.length) {
      ss.answers[ss.cur] = ss.items[ss.cur].order[idx]; save(); viewKuis();
    } else if (e.key === "ArrowRight" && ss.cur < ss.items.length - 1) { ss.cur++; save(); viewKuis(); }
    else if (e.key === "ArrowLeft" && ss.cur > 0) { ss.cur--; save(); viewKuis(); }
  });

  async function finishQuiz() {
    const ss = S.session;
    const empty = ss.answers.filter(x => x === null).length;
    const ok = await confirmBox(
      "Selesaikan latihan?",
      empty ? `Masih ada ${empty} soal yang belum dijawab dan akan dihitung salah. Tetap koreksi sekarang?` : "Jawaban Anda akan dikoreksi dan dinilai sekarang.",
      "Koreksi sekarang"
    );
    if (!ok) return;
    const detail = ss.items.map((it, i) => {
      const q = SOAL_BY_ID[it.id];
      return { id: it.id, order: it.order, pick: ss.answers[i], ok: ss.answers[i] === q.a };
    });
    const benar = detail.filter(d => d.ok).length;
    const score = Math.round(benar / detail.length * 100);
    detail.forEach(d => { if (d.ok) delete S.wrong[d.id]; else S.wrong[d.id] = (S.wrong[d.id] || 0) + 1; });
    const result = { label: ss.label, date: Date.now(), dur: Date.now() - ss.start, total: detail.length, benar, score, detail };
    S.history.unshift({ label: result.label, date: result.date, dur: result.dur, total: result.total, benar, score });
    S.history = S.history.slice(0, 50);
    S.result = result;
    ss.finished = true;
    S.session = null;
    save();
    go("#/hasil");
  }

  /* ---------- HASIL & PEMBAHASAN ---------- */
  let reviewFilter = "semua";
  function viewHasil() {
    const r = S.result;
    if (!r) return go("#/latihan");
    const [pred, cls, saran] = predikat(r.score);
    const salah = r.detail.filter(d => !d.ok);
    const color = cls === "ok" ? "var(--up)" : cls === "warn" ? "var(--accent)" : "var(--down)";
    const perTopik = {};
    r.detail.forEach(d => { const t = SOAL_BY_ID[d.id].t; perTopik[t] = perTopik[t] || { b: 0, n: 0 }; perTopik[t].n++; if (d.ok) perTopik[t].b++; });
    const lemah = Object.entries(perTopik).filter(([, v]) => v.b / v.n < 0.7).map(([t]) => t);

    $app.innerHTML = `
      <section class="card" style="text-align:center">
        <h1>Hasil Evaluasi</h1>
        <p class="muted small">${r.label} · ${fmtDate(r.date)} · waktu ${fmtDur(r.dur)}</p>
        <div class="score-ring" style="--p:${r.score};--c:${color}"><div>${r.score}</div></div>
        <p><span class="chip ${cls}">${pred}</span></p>
        <p><strong>${r.benar}</strong> benar dari <strong>${r.total}</strong> soal · <strong>${salah.length}</strong> salah/kosong</p>
        <p class="muted">${saran}</p>
        <div class="row" style="justify-content:center">
          ${salah.length ? `<button class="btn accent" id="retryWrong">🔁 Ulangi ${salah.length} soal yang salah</button>` : ""}
          <a class="btn ghost" href="#/latihan">Latihan baru</a>
        </div>
      </section>

      <section class="card">
        <h2>Nilai per topik</h2>
        ${Object.entries(perTopik).map(([t, v]) => {
          const p = Math.round(v.b / v.n * 100);
          return `<div class="topic-row"><span>${TOPIK[t]}</span><div class="bar"><span style="width:${p}%;background:${p >= 70 ? "var(--up)" : "var(--down)"}"></span></div><span class="small"><strong>${v.b}/${v.n}</strong></span></div>`;
        }).join("")}
        ${lemah.length ? `<p class="mt small">Saran: baca ulang ${lemah.map(t => `<a href="#/materi/${t}">${TOPIK[t]}</a>`).join(", ")}.</p>` : ""}
      </section>

      <section class="card">
        <h2>Pembahasan</h2>
        <div class="tabs" role="tablist">
          <button data-f="semua">Semua (${r.total})</button>
          <button data-f="salah">Salah (${salah.length})</button>
          <button data-f="benar">Benar (${r.benar})</button>
        </div>
        <div id="reviews"></div>
      </section>`;

    const renderReviews = () => {
      $app.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.f === reviewFilter));
      const list = r.detail.map((d, i) => ({ d, i })).filter(({ d }) => reviewFilter === "semua" || (reviewFilter === "salah" ? !d.ok : d.ok));
      document.getElementById("reviews").innerHTML = list.length ? list.map(({ d, i }) => {
        const q = SOAL_BY_ID[d.id];
        return `<div class="review ${d.ok ? "ok" : "no"}">
          <div class="row between"><strong>No. ${i + 1}</strong><span class="chip ${d.ok ? "ok" : "no"}">${d.ok ? "✓ Benar" : d.pick === null ? "– Tidak dijawab" : "✗ Salah"}</span></div>
          <p class="qtext" style="font-size:1rem;margin:8px 0">${q.q}</p>
          <div class="opts">${d.order.map((oi, k) => {
            const c = oi === q.a ? "right" : oi === d.pick ? "wrong" : "";
            const tag = oi === q.a ? " <strong>(jawaban benar)</strong>" : oi === d.pick ? " <strong>(jawaban Anda)</strong>" : "";
            return `<div class="opt ${c}"><span class="key">${HURUF[k]}</span><span>${q.o[oi]}${tag}</span></div>`;
          }).join("")}</div>
          <div class="explain">💡 <strong>Pembahasan:</strong> ${q.p} <a class="small" href="#/materi/${q.t}">Baca materi →</a></div>
        </div>`;
      }).join("") : `<div class="empty">Tidak ada soal di kategori ini.</div>`;
    };
    $app.querySelector(".tabs").onclick = e => { if (e.target.dataset.f) { reviewFilter = e.target.dataset.f; renderReviews(); } };
    reviewFilter = salah.length ? reviewFilter : "semua";
    renderReviews();
    const rw = document.getElementById("retryWrong");
    if (rw) rw.onclick = () => { reviewFilter = "semua"; startQuiz(salah.map(d => d.id), "Ulang soal yang salah"); };
  }

  /* ---------- PROGRES & RIWAYAT ---------- */
  function viewRiwayat() {
    const st = stats();
    const h = S.history;
    const last = h.slice(0, 10).reverse();
    $app.innerHTML = `
      <h1>Progres Belajar</h1>
      <section class="grid g4">
        <div class="card stat"><div class="num">${st.pct}%</div><div class="lbl">Materi selesai</div></div>
        <div class="card stat"><div class="num">${Object.keys(S.examples).length}/${CONTOH.length}</div><div class="lbl">Contoh dipahami</div></div>
        <div class="card stat"><div class="num">${st.best}</div><div class="lbl">Nilai terbaik</div></div>
        <div class="card stat"><div class="num">${st.wrong}</div><div class="lbl">Soal perlu diulang</div></div>
      </section>

      <section class="card">
        <h2>Status materi</h2>
        ${MATERI.map(m => `<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><a href="#/materi/${m.id}">${m.judul}</a>${S.done[m.id] ? `<span class="chip ok">✓ Selesai</span>` : `<span class="chip warn">Belum</span>`}</div>`).join("")}
      </section>

      ${last.length > 1 ? `
      <section class="card">
        <h2>Tren nilai (${last.length} latihan terakhir)</h2>
        <svg viewBox="0 0 ${Math.max(last.length - 1, 1) * 60 + 40} 140" width="100%" height="160" preserveAspectRatio="none" role="img" aria-label="Grafik tren nilai">
          <line x1="20" y1="120" x2="${(last.length - 1) * 60 + 20}" y2="120" stroke="currentColor" opacity=".2"/>
          <line x1="20" y1="20" x2="${(last.length - 1) * 60 + 20}" y2="20" stroke="currentColor" opacity=".1" stroke-dasharray="4 4"/>
          <polyline fill="none" stroke="var(--primary)" stroke-width="3" points="${last.map((x, i) => `${i * 60 + 20},${120 - x.score}`).join(" ")}"/>
          ${last.map((x, i) => `<circle cx="${i * 60 + 20}" cy="${120 - x.score}" r="5" fill="var(--primary)"><title>${x.score}</title></circle><text x="${i * 60 + 20}" y="${112 - x.score}" font-size="12" text-anchor="middle" fill="currentColor">${x.score}</text>`).join("")}
        </svg>
      </section>` : ""}

      <section class="card">
        <h2>Riwayat latihan</h2>
        ${h.length ? `<div class="table-wrap"><table>
          <tr><th>Tanggal</th><th>Sesi</th><th>Benar</th><th>Nilai</th></tr>
          ${h.map(x => `<tr><td>${fmtDate(x.date)}</td><td>${x.label}<br><span class="muted small">${fmtDur(x.dur)}</span></td><td>${x.benar}/${x.total}</td><td><span class="chip ${predikat(x.score)[1]}">${x.score}</span></td></tr>`).join("")}
        </table></div>` : `<div class="empty">Belum ada riwayat. <a href="#/latihan">Mulai latihan pertama →</a></div>`}
      </section>

      <section class="card">
        <h2>Data di perangkat ini</h2>
        <p class="muted small">Progres tersimpan di browser perangkat ini (localStorage). Jika Anda menghapus data browser atau memakai perangkat lain, progres tidak ikut terbawa. Gunakan cadangan untuk memindahkan progres.</p>
        <div class="row">
          <button class="btn ghost sm" id="exp">⬇ Unduh cadangan</button>
          <label class="btn ghost sm" style="cursor:pointer">⬆ Pulihkan cadangan<input type="file" id="imp" accept=".json,application/json" hidden></label>
          <button class="btn warn sm" id="reset">Hapus semua progres</button>
        </div>
      </section>`;

    document.getElementById("reset").onclick = async () => {
      if (await confirmBox("Hapus semua progres?", "Materi selesai, riwayat nilai, dan daftar soal salah akan dihapus dari perangkat ini. Tindakan ini tidak bisa dibatalkan.", "Hapus")) {
        S = defaultState(); save(); toast("Progres dihapus"); viewRiwayat();
      }
    };
    document.getElementById("exp").onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `progres-agoyo-trading-${new Date().toISOString().slice(0, 10)}.json`;
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById("imp").onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          if (typeof data !== "object" || !Array.isArray(data.history)) throw 0;
          S = Object.assign(defaultState(), data); save(); toast("Progres dipulihkan ✓"); viewRiwayat();
        } catch (err) { toast("File cadangan tidak valid"); }
      };
      rd.readAsText(f);
    };
  }

  /* ---------- Mulai ---------- */
  document.getElementById("yr").textContent = new Date().getFullYear();
  route();
})();
