/* ============================================================
   DATA DUMMY (in-memory, sesuai fitur & kebutuhan pada laporan)
   ============================================================ */
const state = {
  role: null,
  krsStatus: "draft", // draft -> diajukan -> disetujui
  ukt: {
    status: "lunas",
    semester: "Genap 2025/2026",
    tanggal: "02 Feb 2026",
    metode: "Transfer Bank",
  },
  presensiHariIni: false,
};

const mataKuliah = [
  { kode: "IF301", nama: "Rekayasa Perangkat Lunak", sks: 3, dosen: "Ade Elvina, M.Kom.", jadwal: "Senin 08:00" },
  { kode: "IF215", nama: "Basis Data Lanjut", sks: 3, dosen: "Jahrudin, M.Kom.", jadwal: "Selasa 10:00" },
  { kode: "IF220", nama: "Pemrograman Web", sks: 3, dosen: "Nola J. K. Putri, M.T.", jadwal: "Rabu 13:00" },
  { kode: "IF108", nama: "Struktur Data", sks: 3, dosen: "Afam M. Hisam, M.Kom.", jadwal: "Kamis 08:00" },
  { kode: "UNV002", nama: "Kewirausahaan", sks: 2, dosen: "Muhammad F. A. Azis, M.M.", jadwal: "Jumat 10:00" },
];
let krsPilihan = ["IF301", "IF215", "IF220"];

const khsData = [
  { semester: "Ganjil 2025/2026", matkul: "Pemrograman Berorientasi Objek", sks: 3, nilai: "A" },
  { semester: "Ganjil 2025/2026", matkul: "Jaringan Komputer", sks: 3, nilai: "A-" },
  { semester: "Ganjil 2025/2026", matkul: "Analisis &amp; Perancangan Sistem", sks: 3, nilai: "B+" },
  { semester: "Ganjil 2025/2026", matkul: "Statistika", sks: 2, nilai: "A" },
];

const jadwalMengajar = [
  { matkul: "Rekayasa Perangkat Lunak", kelas: "IF-3A", hari: "Senin", jam: "08:00–10:30", ruang: "R.301" },
  { matkul: "Rekayasa Perangkat Lunak", kelas: "IF-3B", hari: "Rabu", jam: "08:00–10:30", ruang: "R.302" },
  { matkul: "Analisis Kebutuhan Sistem", kelas: "IF-3A", hari: "Kamis", jam: "13:00–15:30", ruang: "R.301" },
];

const krsBimbingan = [
  { nim: "2201010023", nama: "Nurmaini", sks: 15, status: "pending" },
  { nim: "2201010045", nama: "Muhammad Fayiz A. A.", sks: 18, status: "pending" },
  { nim: "2201010012", nama: "Nola Julianti K. P.", sks: 15, status: "disetujui" },
  { nim: "2201010067", nama: "Afam Muhammad Hisam", sks: 12, status: "disetujui" },
];

const mahasiswaKelas = [
  { nim: "2201010023", nama: "Nurmaini", hadir: 11, total: 12 },
  { nim: "2201010045", nama: "Muhammad Fayiz A. A.", hadir: 12, total: 12 },
  { nim: "2201010012", nama: "Nola Julianti K. P.", hadir: 9, total: 12 },
  { nim: "2201010067", nama: "Afam Muhammad Hisam", hadir: 10, total: 12 },
  { nim: "2201010081", nama: "Jahrudin Putra", hadir: 12, total: 12 },
];

const validasiKRS = [
  { prodi: "S1 Informatika", semester: "6", diajukan: 184, disetujui: 161, pending: 23 },
  { prodi: "S1 Manajemen", semester: "6", diajukan: 210, disetujui: 198, pending: 12 },
  { prodi: "S1 Akuntansi", semester: "6", diajukan: 176, disetujui: 170, pending: 6 },
];

const pembayaranUKT = [
  { nim: "2201010023", nama: "Nurmaini", nominal: "Rp 3.500.000", status: "lunas", tanggal: "02 Feb 2026" },
  { nim: "2201010045", nama: "Muhammad Fayiz A. A.", nominal: "Rp 3.500.000", status: "lunas", tanggal: "28 Jan 2026" },
  { nim: "2201010099", nama: "Rangga Saputra", nominal: "Rp 3.500.000", status: "menunggu verifikasi", tanggal: "10 Feb 2026" },
  { nim: "2201010102", nama: "Maria Bunga", nominal: "Rp 3.500.000", status: "belum bayar", tanggal: "—" },
];

const akunPengguna = [
  { nama: "Nurmaini", peran: "Mahasiswa", status: "aktif", terakhir: "Hari ini, 09:12" },
  { nama: "Jahrudin, M.Kom.", peran: "Dosen", status: "aktif", terakhir: "Hari ini, 07:45" },
  { nama: "Staf BAAK", peran: "Staf Akademik", status: "aktif", terakhir: "Kemarin, 16:20" },
  { nama: "Staf Keuangan", peran: "Staf Keuangan", status: "nonaktif sementara", terakhir: "3 hari lalu" },
];

/* ============================================================
   ROLE CONFIG: menu, label, & kredensial demo per peran
   ============================================================ */
const roleConfig = {
  mahasiswa: {
    label: "Mahasiswa",
    name: "Nurmaini",
    sub: "NIM 2201010023 · S1 Informatika",
    username: "nurmaini",
    password: "mhs123",
    menu: [
      ["ringkasan", "Ringkasan"],
      ["krs", "KRS Online"],
      ["khs", "KHS"],
      ["jadwal", "Jadwal Kuliah"],
      ["presensi", "Presensi"],
      ["ukt", "Pembayaran UKT"],
    ],
  },
  dosen: {
    label: "Dosen",
    name: "Jahrudin, M.Kom.",
    sub: "Dosen Wali · Prodi S1 Informatika",
    username: "jahrudin",
    password: "dosen123",
    menu: [
      ["ringkasan", "Ringkasan"],
      ["verifikasi-krs", "Verifikasi KRS"],
      ["input-nilai", "Input Nilai (KHS)"],
      ["jadwal-mengajar", "Jadwal Mengajar"],
      ["presensi-kelas", "Rekap Presensi"],
    ],
  },
  baak: {
    label: "Staf Akademik (BAAK)",
    name: "Staf BAAK",
    sub: "Bagian Administrasi Akademik",
    username: "baak",
    password: "baak123",
    menu: [
      ["ringkasan", "Ringkasan"],
      ["data-akademik", "Data Akademik"],
      ["validasi", "Validasi KRS/KHS"],
      ["laporan-akademik", "Laporan Akademik"],
    ],
  },
  keuangan: {
    label: "Staf Keuangan",
    name: "Staf Keuangan",
    sub: "Bagian Keuangan Universitas",
    username: "keuangan",
    password: "keu123",
    menu: [
      ["ringkasan", "Ringkasan"],
      ["verifikasi-ukt", "Verifikasi UKT"],
      ["laporan-keuangan", "Laporan Keuangan"],
    ],
  },
  admin: {
    label: "Admin / IT Sistem",
    name: "Administrator",
    sub: "Pengelola Sistem &amp; Infrastruktur",
    username: "admin",
    password: "admin123",
    menu: [
      ["ringkasan", "Ringkasan"],
      ["akun", "Akun &amp; Hak Akses"],
      ["pemeliharaan", "Pemeliharaan &amp; Backup"],
    ],
  },
  pimpinan: {
    label: "Pimpinan Universitas",
    name: "Wakil Rektor I",
    sub: "Bidang Akademik &amp; Kemahasiswaan",
    username: "rektorat",
    password: "rektor123",
    menu: [
      ["ringkasan", "Ringkasan Eksekutif"],
      ["laporan", "Laporan Akademik &amp; Keuangan"],
    ],
  },
};

const roleOrder = ["mahasiswa", "dosen", "baak", "keuangan", "admin", "pimpinan"];
let selectedLoginRole = "mahasiswa";

/* ============================================================
   NAVIGATION
   ============================================================ */
function goTo(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  if (viewId === "view-login") {
    renderLoginView();
  }
  closeSidebar();
}

/* ---------- LOGIN VIEW (username & password sungguhan, divalidasi) ---------- */
function renderLoginView() {
  const tabs = roleOrder
    .map((key) => {
      const cfg = roleConfig[key];
      const active = key === selectedLoginRole ? "active" : "";
      return `<button class="role-tab ${active}" onclick="pickLoginRole('${key}')">
        <div class="role-icon">${roleInitials(key)}</div>
        <div class="rt-copy">
          <div class="rt-title">${cfg.label}</div>
          <div class="rt-sub">${cfg.name}</div>
        </div>
      </button>`;
    })
    .join("");
  document.getElementById("role-tabs").innerHTML = tabs;

  const cfg = roleConfig[selectedLoginRole];
  document.getElementById("lf-role-label").textContent = cfg.label;
  document.getElementById("lf-demo-user").textContent = cfg.username;
  document.getElementById("lf-demo-pass").textContent = cfg.password;
  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
  clearLoginErrors();
}

function roleInitials(key) {
  const map = { mahasiswa: "Mh", dosen: "Ds", baak: "Ak", keuangan: "Ku", admin: "It", pimpinan: "Pm" };
  return map[key] || "?";
}

function pickLoginRole(key) {
  selectedLoginRole = key;
  renderLoginView();
}

function clearLoginErrors() {
  document.getElementById("field-username").classList.remove("invalid");
  document.getElementById("field-password").classList.remove("invalid");
}

function submitLogin(e) {
  e.preventDefault();
  clearLoginErrors();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();
  const cfg = roleConfig[selectedLoginRole];
  let valid = true;

  if (!username) {
    document.getElementById("field-username").classList.add("invalid");
    valid = false;
  }
  if (!password) {
    document.getElementById("field-password").classList.add("invalid");
    valid = false;
  }
  if (!valid) return false;

  if (username !== cfg.username || password !== cfg.password) {
    document.getElementById("field-username").classList.add("invalid");
    document.getElementById("field-password").classList.add("invalid");
    document.getElementById("login-error-msg").textContent =
      "Username atau password salah. Gunakan kredensial demo di bawah ini.";
    document.getElementById("login-error-msg").style.display = "block";
    return false;
  }

  document.getElementById("login-error-msg").style.display = "none";
  login(selectedLoginRole);
  return false;
}

function login(role) {
  state.role = role;
  const cfg = roleConfig[role];
  document.getElementById("side-who").textContent = cfg.name;
  document.getElementById("side-role-tag").innerHTML = cfg.label;
  renderSideNav(cfg.menu[0][0]);
  renderPage(cfg.menu[0][0]);
  const d = new Date();
  document.getElementById("topbar-date").textContent = d.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  goTo("view-app");
}

function logout() {
  state.role = null;
  goTo("view-landing");
}

/* ---------- Sidebar mobile toggle ---------- */
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebar-overlay").classList.toggle("show");
}
function closeSidebar() {
  const sb = document.getElementById("sidebar");
  const ov = document.getElementById("sidebar-overlay");
  if (sb) sb.classList.remove("open");
  if (ov) ov.classList.remove("show");
}

function renderSideNav(active) {
  const cfg = roleConfig[state.role];
  const nav = document.getElementById("side-nav");
  nav.innerHTML = cfg.menu
    .map(
      ([key, label]) =>
        `<button class="side-link ${key === active ? "active" : ""}" onclick="switchPage('${key}')"><span class="dot"></span>${label}</button>`,
    )
    .join("");
}

function switchPage(key) {
  renderSideNav(key);
  renderPage(key);
  closeSidebar();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toast-text").textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2400);
}

/* ============================================================
   PAGE RENDERERS
   ============================================================ */
function renderPage(key) {
  const titles = Object.fromEntries(roleConfig[state.role].menu);
  document.getElementById("topbar-title").innerHTML = titles[key];
  const el = document.getElementById("app-content");
  const renderers = {
    ringkasan: pageRingkasan,
    krs: pageKRS,
    khs: pageKHS,
    jadwal: pageJadwal,
    presensi: pagePresensi,
    ukt: pageUKT,
    "verifikasi-krs": pageVerifikasiKRS,
    "input-nilai": pageInputNilai,
    "jadwal-mengajar": pageJadwalMengajar,
    "presensi-kelas": pagePresensiKelas,
    "data-akademik": pageDataAkademik,
    validasi: pageValidasi,
    "laporan-akademik": pageLaporanAkademik,
    "verifikasi-ukt": pageVerifikasiUKT,
    "laporan-keuangan": pageLaporanKeuangan,
    akun: pageAkun,
    pemeliharaan: pagePemeliharaan,
    laporan: pageLaporanPimpinan,
  };
  el.innerHTML = renderers[key] ? renderers[key]() : `<div class="empty">Halaman belum tersedia.</div>`;
}

function wrapTable(inner) {
  return `<div class="table-responsive">${inner}</div>`;
}

/* ---------- MAHASISWA ---------- */
function pageRingkasan() {
  const sksTotal = mataKuliah.filter((m) => krsPilihan.includes(m.kode)).reduce((a, m) => a + m.sks, 0);
  return `
<div class="stat-grid">
  <div class="stat"><div class="label">Status KRS</div><div class="value" style="font-size:19px;">${krsStatusLabel()}</div><div class="sub ${state.krsStatus === "disetujui" ? "ok" : "warn"}">${sksTotal} SKS diambil</div></div>
  <div class="stat"><div class="label">IPK Sementara</div><div class="value">3.71</div><div class="sub ok">Naik dari 3.65</div></div>
  <div class="stat"><div class="label">Kehadiran</div><div class="value">92%</div><div class="sub ok">11 dari 12 pertemuan</div></div>
  <div class="stat"><div class="label">Status UKT</div><div class="value" style="font-size:19px;">Lunas</div><div class="sub ok">${state.ukt.tanggal}</div></div>
</div>
<div class="card">
  <h3>Jadwal Terdekat <span class="small">Minggu ini</span></h3>
  ${wrapTable(
    `<table><thead><tr><th>Mata Kuliah</th><th>Dosen</th><th>Jadwal</th></tr></thead>
  <tbody>${mataKuliah
    .filter((m) => krsPilihan.includes(m.kode))
    .map((m) => `<tr><td>${m.nama}</td><td>${m.dosen}</td><td>${m.jadwal}</td></tr>`)
    .join("")}</tbody></table>`,
  )}
</div>`;
}
function krsStatusLabel() {
  return state.krsStatus === "draft" ? "Draft" : state.krsStatus === "diajukan" ? "Menunggu Verifikasi" : "Disetujui";
}
function pageKRS() {
  const rows = mataKuliah
    .map((m) => {
      const checked = krsPilihan.includes(m.kode) ? "checked" : "";
      const disabled = state.krsStatus !== "draft" ? "disabled" : "";
      return `<tr>
    <td><input type="checkbox" ${checked} ${disabled} onchange="toggleMatkul('${m.kode}')"></td>
    <td>${m.kode}</td><td>${m.nama}</td><td>${m.sks}</td><td>${m.dosen}</td><td>${m.jadwal}</td>
  </tr>`;
    })
    .join("");
  const sksTotal = mataKuliah.filter((m) => krsPilihan.includes(m.kode)).reduce((a, m) => a + m.sks, 0);
  const badge =
    state.krsStatus === "draft"
      ? '<span class="badge neutral">Draft</span>'
      : state.krsStatus === "diajukan"
        ? '<span class="badge pending">Menunggu verifikasi dosen wali</span>'
        : '<span class="badge ok">Disetujui dosen wali</span>';
  return `
<div class="card">
  <h3>Kartu Rencana Studi — Genap 2025/2026 ${badge}</h3>
  ${wrapTable(
    `<table><thead><tr><th></th><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Dosen</th><th>Jadwal</th></tr></thead>
  <tbody>${rows}</tbody></table>`,
  )}
  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; flex-wrap:wrap; gap:10px;">
    <div class="mono" style="font-size:13px; color:var(--ink-soft);">Total ${sksTotal} SKS diambil</div>
    ${
      state.krsStatus === "draft"
        ? `<button class="btn-sm solid" onclick="ajukanKRS()">Ajukan KRS ke Dosen Wali</button>`
        : state.krsStatus === "diajukan"
          ? `<button class="btn-sm" disabled>Menunggu Verifikasi</button>`
          : `<button class="btn-sm" disabled>KRS Sudah Disetujui</button>`
    }
  </div>
</div>`;
}
function toggleMatkul(kode) {
  if (krsPilihan.includes(kode)) krsPilihan = krsPilihan.filter((k) => k !== kode);
  else krsPilihan.push(kode);
  renderPage("krs");
}
function ajukanKRS() {
  state.krsStatus = "diajukan";
  renderPage("krs");
  showToast("KRS diajukan ke dosen wali untuk diverifikasi.");
}
function pageKHS() {
  const rows = khsData
    .map((k) => `<tr><td>${k.matkul}</td><td>${k.sks}</td><td><span class="badge ok">${k.nilai}</span></td></tr>`)
    .join("");
  return `
<div class="card">
  <h3>KHS — Ganjil 2025/2026 <span class="small">IP Semester: 3.75</span></h3>
  ${wrapTable(`<table><thead><tr><th>Mata Kuliah</th><th>SKS</th><th>Nilai</th></tr></thead><tbody>${rows}</tbody></table>`)}
  <div style="margin-top:16px;"><button class="btn-sm solid" onclick="showToast('KHS diunduh sebagai PDF (simulasi).')">Cetak KHS</button></div>
</div>`;
}
function pageJadwal() {
  const rows = mataKuliah
    .filter((m) => krsPilihan.includes(m.kode))
    .map((m) => `<tr><td>${m.nama}</td><td>${m.dosen}</td><td>${m.jadwal}</td><td>R.301</td></tr>`)
    .join("");
  return `<div class="card"><h3>Jadwal Kuliah — Genap 2025/2026</h3>
  ${wrapTable(
    `<table><thead><tr><th>Mata Kuliah</th><th>Dosen</th><th>Jadwal</th><th>Ruang</th></tr></thead><tbody>${rows || '<tr><td colspan=4 class="empty">Belum ada KRS disetujui.</td></tr>'}</tbody></table>`,
  )}</div>`;
}
function pagePresensi() {
  return `
<div class="card">
  <h3>Presensi Hari Ini</h3>
  <p style="color:var(--ink-soft); font-size:13.5px; margin-top:-6px;">Rekayasa Perangkat Lunak — Senin, 08:00–10:30, R.301</p>
  ${
    state.presensiHariIni
      ? `<span class="badge ok">Sudah presensi pukul 08:04</span>`
      : `<button class="btn-sm solid" onclick="presensiSekarang()">Presensi Sekarang</button>`
  }
</div>
<div class="card">
  <h3>Riwayat Kehadiran <span class="small">92% · 11 dari 12 pertemuan</span></h3>
  ${wrapTable(`<table><thead><tr><th>Pertemuan</th><th>Tanggal</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>12</td><td>Hari ini</td><td>${state.presensiHariIni ? '<span class="badge ok">Hadir</span>' : '<span class="badge pending">Belum presensi</span>'}</td></tr>
    <tr><td>11</td><td>06 Jul 2026</td><td><span class="badge ok">Hadir</span></td></tr>
    <tr><td>10</td><td>29 Jun 2026</td><td><span class="badge warn">Tidak Hadir</span></td></tr>
    <tr><td>9</td><td>22 Jun 2026</td><td><span class="badge ok">Hadir</span></td></tr>
  </tbody></table>`)}
</div>`;
}
function presensiSekarang() {
  state.presensiHariIni = true;
  renderPage("presensi");
  showToast(
    "Presensi tercatat pukul " +
      new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
  );
}
function pageUKT() {
  return `
<div class="card">
  <h3>Status Pembayaran UKT — ${state.ukt.semester}</h3>
  ${wrapTable(`<table><tbody>
    <tr><td style="color:var(--ink-soft);">Status</td><td><span class="badge ok">Lunas</span></td></tr>
    <tr><td style="color:var(--ink-soft);">Tanggal Bayar</td><td>${state.ukt.tanggal}</td></tr>
    <tr><td style="color:var(--ink-soft);">Metode</td><td>${state.ukt.metode}</td></tr>
    <tr><td style="color:var(--ink-soft);">Hak Akses KRS</td><td><span class="badge ok">Aktif</span></td></tr>
  </tbody></table>`)}
  <div style="margin-top:16px;"><button class="btn-sm" onclick="showToast('Bukti pembayaran diunduh (simulasi).')">Unduh Bukti Pembayaran</button></div>
</div>
<div class="card">
  <h3>Riwayat Pembayaran</h3>
  ${wrapTable(`<table><thead><tr><th>Semester</th><th>Nominal</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>Genap 2025/2026</td><td>Rp 3.500.000</td><td><span class="badge ok">Lunas</span></td></tr>
    <tr><td>Ganjil 2025/2026</td><td>Rp 3.500.000</td><td><span class="badge ok">Lunas</span></td></tr>
  </tbody></table>`)}
</div>`;
}

/* ---------- DOSEN ---------- */
function pageVerifikasiKRS() {
  const rows = krsBimbingan
    .map(
      (m, i) => `<tr>
  <td>${m.nim}</td><td>${m.nama}</td><td>${m.sks} SKS</td>
  <td>${m.status === "pending" ? '<span class="badge pending">Menunggu</span>' : '<span class="badge ok">Disetujui</span>'}</td>
  <td>${m.status === "pending" ? `<button class="btn-sm solid" onclick="setujuiKRS(${i})">Setujui</button>` : '<button class="btn-sm" disabled>Selesai</button>'}</td>
</tr>`,
    )
    .join("");
  return `<div class="card"><h3>Verifikasi KRS Mahasiswa Bimbingan <span class="small">${krsBimbingan.filter((m) => m.status === "pending").length} menunggu</span></h3>
  ${wrapTable(`<table><thead><tr><th>NIM</th><th>Nama</th><th>SKS</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function setujuiKRS(i) {
  krsBimbingan[i].status = "disetujui";
  renderPage("verifikasi-krs");
  showToast("KRS " + krsBimbingan[i].nama + " disetujui.");
}

function pageInputNilai() {
  const rows = mahasiswaKelas
    .map(
      (m, i) => `<tr>
  <td>${m.nim}</td><td>${m.nama}</td>
  <td><select id="nilai-${i}"><option>A</option><option selected>A-</option><option>B+</option><option>B</option><option>C</option></select></td>
</tr>`,
    )
    .join("");
  return `<div class="card"><h3>Input Nilai — Rekayasa Perangkat Lunak (IF-3A)</h3>
  ${wrapTable(`<table><thead><tr><th>NIM</th><th>Nama</th><th>Nilai</th></tr></thead><tbody>${rows}</tbody></table>`)}
  <div style="margin-top:16px;"><button class="btn-sm solid" onclick="showToast('Nilai tersimpan ke KHS mahasiswa.')">Simpan Nilai</button></div></div>`;
}
function pageJadwalMengajar() {
  const rows = jadwalMengajar
    .map((j) => `<tr><td>${j.matkul}</td><td>${j.kelas}</td><td>${j.hari}, ${j.jam}</td><td>${j.ruang}</td></tr>`)
    .join("");
  return `<div class="card"><h3>Jadwal Mengajar — Genap 2025/2026</h3>
  ${wrapTable(`<table><thead><tr><th>Mata Kuliah</th><th>Kelas</th><th>Waktu</th><th>Ruang</th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function pagePresensiKelas() {
  const rows = mahasiswaKelas
    .map(
      (m) =>
        `<tr><td>${m.nim}</td><td>${m.nama}</td><td>${m.hadir}/${m.total}</td><td>${Math.round((m.hadir / m.total) * 100)}%</td></tr>`,
    )
    .join("");
  return `<div class="card"><h3>Rekap Presensi — Rekayasa Perangkat Lunak (IF-3A)</h3>
  ${wrapTable(`<table><thead><tr><th>NIM</th><th>Nama</th><th>Hadir</th><th>Persentase</th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}

/* ---------- STAF AKADEMIK (BAAK) ---------- */
function pageDataAkademik() {
  const rows = mataKuliah
    .map((m) => `<tr><td>${m.kode}</td><td>${m.nama}</td><td>${m.sks}</td><td>${m.dosen}</td><td>${m.jadwal}</td></tr>`)
    .join("");
  return `<div class="card"><h3>Data Mata Kuliah &amp; Pengampu <span class="small">${mataKuliah.length} mata kuliah aktif</span></h3>
  ${wrapTable(`<table><thead><tr><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Dosen Pengampu</th><th>Jadwal</th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function pageValidasi() {
  const rows = validasiKRS
    .map(
      (v) =>
        `<tr><td>${v.prodi}</td><td>Sem. ${v.semester}</td><td>${v.diajukan}</td><td><span class="badge ok">${v.disetujui}</span></td><td><span class="badge pending">${v.pending}</span></td></tr>`,
    )
    .join("");
  return `<div class="card"><h3>Validasi KRS/KHS per Program Studi</h3>
  ${wrapTable(`<table><thead><tr><th>Program Studi</th><th>Semester</th><th>Diajukan</th><th>Disetujui</th><th>Pending</th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function pageLaporanAkademik() {
  return `
<div class="stat-grid">
  <div class="stat"><div class="label">Total Mahasiswa Aktif</div><div class="value">1.842</div><div class="sub ok">Semester Genap</div></div>
  <div class="stat"><div class="label">KRS Terverifikasi</div><div class="value">92%</div><div class="sub ok">529 dari 570</div></div>
  <div class="stat"><div class="label">Rata-rata IPK</div><div class="value">3.42</div><div class="sub ok">Naik 0.05</div></div>
  <div class="stat"><div class="label">Kehadiran Rata-rata</div><div class="value">89%</div><div class="sub warn">Turun 2%</div></div>
</div>
<div class="card"><h3>Ekspor Laporan</h3>
<p style="color:var(--ink-soft); font-size:13.5px; margin-top:-6px;">Laporan akademik semester berjalan untuk kebutuhan pimpinan.</p>
<button class="btn-sm solid" onclick="showToast('Laporan akademik diekspor (simulasi).')">Ekspor Laporan Akademik</button></div>`;
}

/* ---------- STAF KEUANGAN ---------- */
function pageVerifikasiUKT() {
  const rows = pembayaranUKT
    .map((p, i) => {
      const badge =
        p.status === "lunas"
          ? '<span class="badge ok">Lunas</span>'
          : p.status === "menunggu verifikasi"
            ? '<span class="badge pending">Menunggu Verifikasi</span>'
            : '<span class="badge warn">Belum Bayar</span>';
      const action =
        p.status === "menunggu verifikasi"
          ? `<button class="btn-sm solid" onclick="verifikasiUKT(${i})">Verifikasi</button>`
          : '<button class="btn-sm" disabled>—</button>';
      return `<tr><td>${p.nim}</td><td>${p.nama}</td><td>${p.nominal}</td><td>${badge}</td><td>${p.tanggal}</td><td>${action}</td></tr>`;
    })
    .join("");
  return `<div class="card"><h3>Verifikasi Pembayaran UKT <span class="small">Genap 2025/2026</span></h3>
  ${wrapTable(`<table><thead><tr><th>NIM</th><th>Nama</th><th>Nominal</th><th>Status</th><th>Tanggal</th><th></th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function verifikasiUKT(i) {
  pembayaranUKT[i].status = "lunas";
  renderPage("verifikasi-ukt");
  showToast("Pembayaran " + pembayaranUKT[i].nama + " terverifikasi — akses KRS diaktifkan.");
}
function pageLaporanKeuangan() {
  return `
<div class="stat-grid">
  <div class="stat"><div class="label">Total UKT Diterima</div><div class="value" style="font-size:22px;">Rp 5,8 M</div><div class="sub ok">Genap 2025/2026</div></div>
  <div class="stat"><div class="label">Sudah Lunas</div><div class="value">1.688</div><div class="sub ok">91,7%</div></div>
  <div class="stat"><div class="label">Menunggu Verifikasi</div><div class="value">96</div><div class="sub warn">5,2%</div></div>
  <div class="stat"><div class="label">Belum Bayar</div><div class="value">58</div><div class="sub warn">3,1%</div></div>
</div>
<div class="card"><h3>Ekspor Laporan Keuangan</h3>
<button class="btn-sm solid" onclick="showToast('Laporan keuangan diekspor (simulasi).')">Ekspor Laporan Keuangan</button></div>`;
}

/* ---------- ADMIN / IT ---------- */
function pageAkun() {
  const rows = akunPengguna
    .map(
      (a) =>
        `<tr><td>${a.nama}</td><td>${a.peran}</td><td>${a.status === "aktif" ? '<span class="badge ok">Aktif</span>' : '<span class="badge warn">Nonaktif</span>'}</td><td>${a.terakhir}</td></tr>`,
    )
    .join("");
  return `<div class="card"><h3>Akun &amp; Hak Akses Pengguna</h3>
  ${wrapTable(`<table><thead><tr><th>Nama</th><th>Peran</th><th>Status</th><th>Aktivitas Terakhir</th></tr></thead><tbody>${rows}</tbody></table>`)}</div>`;
}
function pagePemeliharaan() {
  return `
<div class="card"><h3>Status Sistem</h3>
${wrapTable(`<table><tbody>
  <tr><td style="color:var(--ink-soft);">Uptime Server</td><td><span class="badge ok">99.8%</span></td></tr>
  <tr><td style="color:var(--ink-soft);">Backup Terakhir</td><td>Hari ini, 03:00</td></tr>
  <tr><td style="color:var(--ink-soft);">Ukuran Basis Data</td><td>2,4 GB</td></tr>
</tbody></table>`)}
<div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
  <button class="btn-sm solid" onclick="showToast('Backup manual dijalankan (simulasi).')">Jalankan Backup Manual</button>
  <button class="btn-sm" onclick="showToast('Log sistem diunduh (simulasi).')">Unduh Log Sistem</button>
</div></div>`;
}

/* ---------- PIMPINAN ---------- */
function pageLaporanPimpinan() {
  return `
<div class="stat-grid">
  <div class="stat"><div class="label">Mahasiswa Aktif</div><div class="value">1.842</div><div class="sub ok">3 Program Studi</div></div>
  <div class="stat"><div class="label">Rata-rata IPK</div><div class="value">3.42</div><div class="sub ok">Naik 0.05</div></div>
  <div class="stat"><div class="label">UKT Terkumpul</div><div class="value" style="font-size:22px;">Rp 5,8 M</div><div class="sub ok">91,7% lunas</div></div>
  <div class="stat"><div class="label">Kehadiran Rata-rata</div><div class="value">89%</div><div class="sub warn">Turun 2%</div></div>
</div>
<div class="card"><h3>Ringkasan per Program Studi</h3>
${wrapTable(`<table><thead><tr><th>Program Studi</th><th>Mahasiswa</th><th>Rata-rata IPK</th><th>UKT Lunas</th></tr></thead>
<tbody>
  <tr><td>S1 Informatika</td><td>612</td><td>3.51</td><td>93%</td></tr>
  <tr><td>S1 Manajemen</td><td>701</td><td>3.38</td><td>90%</td></tr>
  <tr><td>S1 Akuntansi</td><td>529</td><td>3.36</td><td>92%</td></tr>
</tbody></table>`)}</div>
<div class="card"><h3>Ekspor Laporan Eksekutif</h3>
<button class="btn-sm solid" onclick="showToast('Laporan eksekutif diekspor (simulasi).')">Ekspor Laporan</button></div>`;
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("login-form").addEventListener("submit", submitLogin);
});
