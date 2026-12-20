'use strict';

const STORAGE_KEY = 'portal_bansos_reports_v1';

const BENEFICIARIES = [
  {
    nik: '3374011205880004',
    head: 'Siti Aminah',
    district: 'Semarang Tengah',
    subdistrict: 'Sekayu',
    batchId: 'BCH-SMG-041',
    post: 'Balai Kelurahan Sekayu',
    schedule: '10 Des 2026 · 08.30 - 11.30 WIB',
    packageTier: 'Paket Sembako Penuh (6 Item)',
    tierKey: 'penuh',
    status: 'Tersalurkan'
  },
  {
    nik: '3374112408910002',
    head: 'Ahmad Fauzi',
    district: 'Banyumanik',
    subdistrict: 'Srondol Wetan',
    batchId: 'BCH-BYM-042',
    post: 'Gudang Posko Kecamatan Banyumanik',
    schedule: '11 Des 2026 · 09.00 - 13.00 WIB',
    packageTier: 'Paket Sembako Penuh (6 Item)',
    tierKey: 'penuh',
    status: 'Dalam Pengiriman'
  },
  {
    nik: '3374060903790007',
    head: 'Ratna Dewi',
    district: 'Pedurungan',
    subdistrict: 'Tlogosari Kulon',
    batchId: 'BCH-PDR-043',
    post: 'Aula RW 08 Tlogosari',
    schedule: '12 Des 2026 · 08.00 - 12.00 WIB',
    packageTier: 'Paket Sembako Prioritas (8 Item)',
    tierKey: 'prioritas',
    status: 'Terjadwal'
  },
  {
    nik: '3374101711840009',
    head: 'Hendra Wijaya',
    district: 'Tembalang',
    subdistrict: 'Sendangmulyo',
    batchId: 'BCH-TMB-045',
    post: 'Posko Terpadu Sendangmulyo',
    schedule: 'Menunggu Verifikasi Ulang RT',
    packageTier: 'Paket Sembako Reguler (4 Item)',
    tierKey: 'reguler',
    status: 'Menunggu Verifikasi'
  },
  {
    nik: '3374081506820003',
    head: 'Yusuf Pranoto',
    district: 'Candisari',
    subdistrict: 'Jatingaleh',
    batchId: 'BCH-CND-044',
    post: 'Balai Warga Jatingaleh',
    schedule: '10 Des 2026 · 13.00 - 16.00 WIB',
    packageTier: 'Paket Sembako Penuh (6 Item)',
    tierKey: 'penuh',
    status: 'Tersalurkan'
  }
];

const DISTRICT_STATS = [
  { district: 'Semarang Tengah', allocated: 1450, distributed: 1390 },
  { district: 'Banyumanik', allocated: 1820, distributed: 1510 },
  { district: 'Pedurungan', allocated: 2100, distributed: 1680 },
  { district: 'Candisari', allocated: 1240, distributed: 1185 },
  { district: 'Tembalang', allocated: 1690, distributed: 1290 }
];

const WAREHOUSE_BATCHES = [
  {
    id: 'BCH-SMG-041',
    district: 'Semarang Tengah',
    post: 'Balai Kelurahan Sekayu',
    target: 480,
    dispatched: 480,
    status: 'Tersalurkan',
    updated: 'Hari ini, 09.40 WIB'
  },
  {
    id: 'BCH-BYM-042',
    district: 'Banyumanik',
    post: 'Posko Srondol Wetan',
    target: 620,
    dispatched: 410,
    status: 'Dalam Pengiriman',
    updated: 'Hari ini, 10.15 WIB'
  },
  {
    id: 'BCH-PDR-043',
    district: 'Pedurungan',
    post: 'Aula RW 08 Tlogosari',
    target: 750,
    dispatched: 0,
    status: 'Terjadwal',
    updated: 'Hari ini, 08.00 WIB'
  },
  {
    id: 'BCH-CND-044',
    district: 'Candisari',
    post: 'Balai Warga Jatingaleh',
    target: 420,
    dispatched: 420,
    status: 'Tersalurkan',
    updated: 'Kemarin, 16.20 WIB'
  },
  {
    id: 'BCH-TMB-045',
    district: 'Tembalang',
    post: 'Posko Sendangmulyo',
    target: 540,
    dispatched: 190,
    status: 'Menunggu Verifikasi',
    updated: 'Hari ini, 11.05 WIB'
  },
  {
    id: 'BCH-PDR-046',
    district: 'Pedurungan',
    post: 'Gudang Logistik Penggaron',
    target: 510,
    dispatched: 510,
    status: 'Tersalurkan',
    updated: 'Kemarin, 15.10 WIB'
  }
];

const COMMODITIES = [
  {
    id: 'beras',
    name: 'Beras Medium Bulog',
    category: 'Pokok',
    qty: '5 Kg / KPM',
    strip: '5 KG · RP 72K',
    price: 72000,
    tiers: ['reguler', 'penuh', 'prioritas'],
    img: 'asset/beras.jpg',
    w: 900,
    h: 900,
    alt: 'Beras medium kemasan alokasi bantuan sosial 5 kilogram'
  },
  {
    id: 'minyak',
    name: 'Minyak Goreng Sawit',
    category: 'Pokok',
    qty: '2 Liter / KPM',
    strip: '2 L · RP 36K',
    price: 36000,
    tiers: ['reguler', 'penuh', 'prioritas'],
    img: 'asset/minyak.webp',
    w: 360,
    h: 360,
    alt: 'Minyak goreng sawit kemasan 2 liter untuk keluarga penerima manfaat'
  },
  {
    id: 'gula',
    name: 'Gula Pasir Kristal',
    category: 'Pokok',
    qty: '1 Kg / KPM',
    strip: '1 KG · RP 18K',
    price: 18000,
    tiers: ['reguler', 'penuh', 'prioritas'],
    img: 'asset/gula.jpg',
    w: 700,
    h: 700,
    alt: 'Gula pasir putih kristal takaran 1 kilogram'
  },
  {
    id: 'telur',
    name: 'Telur Ayam Ras',
    category: 'Protein & Gizi',
    qty: '1 Kg / KPM',
    strip: '1 KG · RP 29K',
    price: 29000,
    tiers: ['reguler', 'penuh', 'prioritas'],
    img: 'asset/telor%20ayam.webp',
    w: 1080,
    h: 1080,
    alt: 'Telur ayam ras segar takaran 1 kilogram siap salur'
  },
  {
    id: 'sapi',
    name: 'Daging Sapi Segar',
    category: 'Protein & Gizi',
    qty: '0,5 Kg / Paket Penuh',
    strip: '0,5 KG · RP 68K',
    price: 68000,
    tiers: ['penuh', 'prioritas'],
    img: 'asset/daging%20sapi.jpg',
    w: 900,
    h: 900,
    alt: 'Daging sapi segar potongan paha 0,5 kilogram bersegel dingin'
  },
  {
    id: 'susu',
    name: 'Susu UHT Fortifikasi',
    category: 'Protein & Gizi',
    qty: '1 Liter / Balita & Lansia',
    strip: '1 L · RP 22K',
    price: 22000,
    tiers: ['penuh', 'prioritas'],
    img: 'asset/susu.jpg',
    w: 400,
    h: 400,
    alt: 'Susu cair UHT fortifikasi kalsium 1 liter untuk gizi keluarga'
  },
  {
    id: 'ayam',
    name: 'Daging Ayam Potong',
    category: 'Protein & Gizi',
    qty: '1 Kg / Prioritas',
    strip: '1 KG · RP 38K',
    price: 38000,
    tiers: ['prioritas'],
    img: 'asset/daging%20ayam.jpg',
    w: 612,
    h: 612,
    alt: 'Daging ayam ras bersih 1 kilogram untuk kategori prioritas'
  },
  {
    id: 'bawang-merah',
    name: 'Bawang Merah Brebes',
    category: 'Dapur & Bumbu',
    qty: '0,5 Kg / Prioritas',
    strip: '0,5 KG · RP 21K',
    price: 21000,
    tiers: ['prioritas'],
    img: 'asset/bawang%20merah.jpg',
    w: 640,
    h: 360,
    alt: 'Bawang merah kering pilihan asal Brebes 0,5 kilogram'
  },
  {
    id: 'bawang-putih',
    name: 'Bawang Putih Kating',
    category: 'Dapur & Bumbu',
    qty: '0,5 Kg / Tambahan',
    strip: '0,5 KG · RP 19K',
    price: 19000,
    tiers: [],
    img: 'asset/bawang%20putih.jpg',
    w: 400,
    h: 300,
    alt: 'Bawang putih kating bersih kemasan jaring 0,5 kilogram'
  },
  {
    id: 'garam',
    name: 'Garam Beryodium Halus',
    category: 'Dapur & Bumbu',
    qty: '500 g / Tambahan',
    strip: '500 G · RP 6K',
    price: 6000,
    tiers: [],
    img: 'asset/garam.jpg',
    w: 650,
    h: 433,
    alt: 'Garam dapur halus beryodium kemasan 500 gram'
  },
  {
    id: 'mentega',
    name: 'Margarin Fortifikasi',
    category: 'Dapur & Bumbu',
    qty: '200 g / Tambahan',
    strip: '200 G · RP 11K',
    price: 11000,
    tiers: [],
    img: 'asset/mentega.webp',
    w: 800,
    h: 800,
    alt: 'Margarin fortifikasi vitamin A kemasan 200 gram'
  },
  {
    id: 'gas',
    name: 'Tabung LPG 3 Kg Subsidi',
    category: 'Energi',
    qty: '1 Tabung / Kuota Khusus',
    strip: '3 KG · RP 18K',
    price: 18000,
    tiers: [],
    img: 'asset/gas.webp',
    w: 705,
    h: 470,
    alt: 'Tabung gas LPG 3 kilogram bersubsidi untuk rumah tangga miskin'
  }
];

const TIER_PRESETS = {
  reguler: {
    label: 'Paket Sembako Reguler',
    items: ['beras', 'minyak', 'gula', 'telur'],
    subsidy: '100% APBD Kota Semarang'
  },
  penuh: {
    label: 'Paket Sembako Penuh',
    items: ['beras', 'minyak', 'gula', 'telur', 'sapi', 'susu'],
    subsidy: '100% APBD + Dana Pengendalian Inflasi'
  },
  prioritas: {
    label: 'Paket Sembako Prioritas',
    items: ['beras', 'minyak', 'gula', 'telur', 'sapi', 'susu', 'ayam', 'bawang-merah'],
    subsidy: '100% APBD + Tambahan Gizi Balita/Lansia'
  }
};

const DEFAULT_REPORTS = [
  {
    batchId: 'BCH-SMG-041',
    district: 'Semarang Tengah',
    reporter: 'Dewi Kartika (RW 02)',
    condition: 'Terverifikasi Lengkap',
    notes: 'Seluruh 480 paket beras dan minyak ditimbang ulang dan tersegel utuh di Posko Sekayu.'
  },
  {
    batchId: 'BCH-CND-044',
    district: 'Candisari',
    reporter: 'Haryanto (RT 05)',
    condition: 'Terverifikasi Lengkap',
    notes: 'Antrean pengambilan selesai tertib sebelum pukul 15.30 WIB dengan bukti tanda terima.'
  }
];

/* Application State */
let activeTribandTab = 'lookup';
let currentRecord = BENEFICIARIES[0];
let activeCatalogCategory = 'Semua';
let activeStatusFilter = 'Semua';
let activeDistrictFilter = '';
let trackerSearch = '';
let simTier = 'penuh';
let simMembers = 4;
let simSelectedIds = new Set(TIER_PRESETS.penuh.items);
let toastTimer = null;

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIDR(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function formatInt(num) {
  return Math.round(num).toLocaleString('id-ID');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
}

function statusMeta(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('tersalur') || s.includes('lengkap') || s.includes('distributed') || s.includes('verified complete')) {
    return { cls: 'sn-status-settled', dot: 'sn-dot-ink', attention: false };
  }
  if (s.includes('pengiriman') || s.includes('transit') || s.includes('menunggu') || s.includes('pending') || s.includes('keterlambatan') || s.includes('delay')) {
    return { cls: 'sn-status-active', dot: 'sn-dot-solar', attention: true };
  }
  if (s.includes('selisih') || s.includes('discrepancy') || s.includes('tidak ditemukan')) {
    return { cls: 'sn-status-alert', dot: 'sn-dot-danger', attention: true };
  }
  return { cls: 'sn-status-scheduled', dot: 'sn-dot-ring', attention: false };
}

function loadReports() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_REPORTS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_REPORTS];
  } catch {
    return [...DEFAULT_REPORTS];
  }
}

function saveReports(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* Storage quota or private mode fallback */
  }
}

function computeTierTotal(tierKey, membersCount) {
  const preset = TIER_PRESETS[tierKey] || TIER_PRESETS.penuh;
  const baseSum = preset.items.reduce((acc, id) => {
    const item = COMMODITIES.find((c) => c.id === id);
    return acc + (item ? item.price : 0);
  }, 0);
  const multiplier = membersCount > 4 ? 1 + (membersCount - 4) * 0.12 : 1;
  return {
    count: preset.items.length,
    total: Math.round((baseSum * multiplier) / 1000) * 1000,
    preset
  };
}

function computeSimulatorSummary() {
  const selected = COMMODITIES.filter((c) => simSelectedIds.has(c.id));
  const baseSum = selected.reduce((sum, item) => sum + item.price, 0);
  const extraFactor = simMembers > 4 ? 1 + (simMembers - 4) * 0.12 : 1;
  const total = Math.round((baseSum * extraFactor) / 1000) * 1000;
  return {
    items: selected,
    total,
    extraPct: simMembers > 4 ? Math.round((extraFactor - 1) * 100) : 0
  };
}

function updateTribandSummary() {
  const statusEl = document.getElementById('summary-status');
  const itemsEl = document.getElementById('summary-items');
  const subsidyEl = document.getElementById('summary-subsidy');
  const totalEl = document.getElementById('summary-total');
  const ctaLabel = document.getElementById('triband-cta-label');

  if (activeTribandTab === 'simulator') {
    const sim = computeSimulatorSummary();
    const preset = TIER_PRESETS[simTier] || TIER_PRESETS.penuh;
    statusEl.textContent = `Simulasi · ${simMembers} Anggota KK`;
    itemsEl.textContent = `${sim.items.length} Komoditas Dipilih${sim.extraPct ? ` (+${sim.extraPct}% kuota)` : ''}`;
    subsidyEl.textContent = preset.subsidy;
    totalEl.textContent = formatIDR(sim.total);
    ctaLabel.textContent = 'Terapkan Simulasi Paket';
    return;
  }

  const tierSelect = document.getElementById('lookup-tier').value;
  ctaLabel.textContent = 'Verifikasi Status KPM';

  if (!currentRecord) {
    statusEl.textContent = 'Data Tidak Ditemukan';
    itemsEl.textContent = '0 Komoditas Terverifikasi';
    subsidyEl.textContent = 'Periksa 16 digit NIK di DTKS';
    totalEl.textContent = 'Rp 0';
    return;
  }

  const effectiveTier = tierSelect === 'auto' ? currentRecord.tierKey : tierSelect;
  const calc = computeTierTotal(effectiveTier, 4);
  statusEl.textContent = `${currentRecord.status} · ${currentRecord.batchId}`;
  itemsEl.textContent = `${calc.count} Komoditas (${calc.preset.label})`;
  subsidyEl.textContent = calc.preset.subsidy;
  totalEl.textContent = formatIDR(calc.total);
}

/* ==========================================================================
   1. BROADSHEET MONUMENTAL KPI & SWISS PROPORTIONAL COMPOSITION TAPE
   ========================================================================== */
function renderBroadsheetKPIs() {
  const totalAlloc = DISTRICT_STATS.reduce((s, d) => s + d.allocated, 0);
  const totalDist = DISTRICT_STATS.reduce((s, d) => s + d.distributed, 0);
  const remaining = Math.max(0, totalAlloc - totalDist);
  const inProcess = Math.round(remaining * 0.614);
  const scheduled = Math.max(0, remaining - inProcess);

  const distPct = ((totalDist / totalAlloc) * 100).toFixed(1);
  const procPct = ((inProcess / totalAlloc) * 100).toFixed(1);
  const schedPct = (100 - parseFloat(distPct) - parseFloat(procPct)).toFixed(1);
  const fullCalc = computeTierTotal('penuh', 4);

  document.getElementById('kpi-distributed').textContent = formatInt(totalDist);
  document.getElementById('kpi-rate-tag').textContent = `${distPct.replace('.', ',')}% CAPAIAN`;
  document.getElementById('kpi-target').textContent = formatInt(totalAlloc);
  document.getElementById('kpi-batches').textContent = String(WAREHOUSE_BATCHES.length);
  document.getElementById('kpi-package-val').textContent = formatIDR(fullCalc.total);

  document.getElementById('composition-summary').textContent =
    `${formatInt(totalDist)} tersalur dari ${formatInt(totalAlloc)} alokasi KPM`;

  const tape = document.getElementById('composition-tape');
  tape.setAttribute(
    'aria-label',
    `Proporsi realisasi distribusi: ${distPct.replace('.', ',')} persen tersalurkan, ${procPct.replace('.', ',')} persen dalam proses, ${schedPct.replace('.', ',')} persen terjadwal`
  );
  tape.innerHTML = `
    <div class="tape-seg tape-seg-ink tabular" style="width: ${distPct}%;"><span class="tape-label">Tersalurkan · ${distPct.replace('.', ',')}%</span></div>
    <div class="tape-seg tape-seg-solar tabular" style="width: ${procPct}%;"><span class="tape-label">${procPct.replace('.', ',')}%</span></div>
    <div class="tape-seg tape-seg-stone tabular" style="width: ${schedPct}%;"><span class="tape-label">${schedPct.replace('.', ',')}%</span></div>
  `;

  document.getElementById('composition-legend').innerHTML = `
    <span class="legend-chip"><i class="legend-swatch" style="background: var(--sn-ink);"></i>Tersalurkan: ${formatInt(totalDist)} paket (${distPct.replace('.', ',')}%)</span>
    <span class="legend-chip"><i class="legend-swatch" style="background: var(--sn-solar); border: 1px solid var(--sn-ink);"></i>Dalam Pengiriman &amp; Audit: ${formatInt(inProcess)} paket (${procPct.replace('.', ',')}%)</span>
    <span class="legend-chip"><i class="legend-swatch" style="background: var(--sn-stone); border: 1px solid var(--sn-hairline);"></i>Terjadwal Posko: ${formatInt(scheduled)} paket (${schedPct.replace('.', ',')}%)</span>
  `;
}

/* ==========================================================================
   2. TRI-BAND ELIGIBILITY LOOKUP & PACKAGE SIMULATOR
   ========================================================================== */
function renderLookupResult(record, query) {
  currentRecord = record || null;
  const box = document.getElementById('lookup-result');
  const errBox = document.getElementById('lookup-error');

  if (!record) {
    errBox.hidden = false;
    errBox.textContent = `Pencarian "${query}" tidak ditemukan pada basis data DTKS Triwulan IV Kota Semarang. Pilih salah satu sampel NIK terdaftar atau masukkan nama kecamatan (contoh: Banyumanik, Pedurungan).`;
    box.innerHTML = `
      <div class="lookup-result-head">
        <div>
          <h3 class="lookup-person-name">Data Belum Ditemukan</h3>
          <div class="lookup-person-nik">Periksa kembali 16 digit NIK sesuai e-KTP.</div>
        </div>
        <span class="sn-status-tag sn-status-alert"><span class="sn-dot sn-dot-danger" aria-hidden="true"></span>Tidak Ditemukan</span>
      </div>
    `;
    updateTribandSummary();
    return;
  }

  errBox.hidden = true;
  errBox.textContent = '';

  const meta = statusMeta(record.status);
  box.innerHTML = `
    <div class="lookup-result-head">
      <div>
        <h3 class="lookup-person-name">${escapeHTML(record.head)}</h3>
        <div class="lookup-person-nik tabular">NIK ${escapeHTML(record.nik)}</div>
      </div>
      <span class="sn-status-tag ${meta.cls}">
        <span class="sn-dot ${meta.dot}" aria-hidden="true"></span>
        ${escapeHTML(record.status)}
      </span>
    </div>
    <dl class="lookup-dl">
      <div class="lookup-dl-item">
        <dt>Kecamatan / Kelurahan</dt>
        <dd>${escapeHTML(record.district)} · ${escapeHTML(record.subdistrict)}</dd>
      </div>
      <div class="lookup-dl-item">
        <dt>Kode Batch Gudang</dt>
        <dd class="tabular">${escapeHTML(record.batchId)}</dd>
      </div>
      <div class="lookup-dl-item">
        <dt>Posko Pengambilan</dt>
        <dd>${escapeHTML(record.post)}</dd>
      </div>
      <div class="lookup-dl-item">
        <dt>Jadwal Gelombang</dt>
        <dd class="tabular">${escapeHTML(record.schedule)}</dd>
      </div>
    </dl>
  `;

  document.querySelectorAll('#sample-buttons [data-sample]').forEach((btn) => {
    btn.classList.toggle('is-selected', btn.dataset.sample === record.nik);
  });

  updateTribandSummary();
}

function handleLookup(queryText, focusOnError) {
  const q = String(queryText || '').trim().toLowerCase();
  if (!q) {
    renderLookupResult(BENEFICIARIES[0], '');
    return;
  }
  const match = BENEFICIARIES.find(
    (b) =>
      b.nik.toLowerCase() === q ||
      b.nik.toLowerCase().includes(q) ||
      b.district.toLowerCase().includes(q) ||
      b.subdistrict.toLowerCase().includes(q) ||
      b.head.toLowerCase().includes(q)
  );
  renderLookupResult(match, queryText.trim());
  if (!match && focusOnError) {
    const errBox = document.getElementById('lookup-error');
    if (errBox) errBox.focus();
  }
}

function renderSimulatorPanel() {
  document.getElementById('sim-member-count').textContent = String(simMembers);
  document.getElementById('btn-member-dec').disabled = simMembers <= 1;
  document.getElementById('btn-member-inc').disabled = simMembers >= 10;

  document.querySelectorAll('#sim-tier-discs [data-sim-tier]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.simTier === simTier));
  });

  const listEl = document.getElementById('sim-items-list');
  const selected = COMMODITIES.filter((c) => simSelectedIds.has(c.id));

  if (!selected.length) {
    listEl.innerHTML = `
      <li class="sim-item-row">
        <span class="sim-item-name">Belum ada komoditas dipilih.</span>
        <span class="sim-item-val">Pilih dari katalog</span>
      </li>
    `;
  } else {
    listEl.innerHTML = selected
      .map(
        (item) => `
      <li class="sim-item-row">
        <span class="sim-item-name">${escapeHTML(item.name)} <span style="color:var(--sn-muted);font-size:12px;">(${escapeHTML(item.qty.split('/')[0].trim())})</span></span>
        <span class="sim-item-val tabular">${formatIDR(item.price)}</span>
      </li>
    `
      )
      .join('');
  }

  updateTribandSummary();
}

function switchTribandTab(tabKey) {
  activeTribandTab = tabKey;
  const isLookup = tabKey === 'lookup';

  document.getElementById('tab-lookup').setAttribute('aria-selected', String(isLookup));
  document.getElementById('tab-simulator').setAttribute('aria-selected', String(!isLookup));
  document.getElementById('panel-lookup').hidden = !isLookup;
  document.getElementById('panel-simulator').hidden = isLookup;

  updateTribandSummary();
}

/* ==========================================================================
   3. SHARP 0PX COMMODITY ALLOCATION CATALOG (ALL 12 REAL ASSET PHOTOS)
   ========================================================================== */
function renderCatalogFilters() {
  const categories = ['Semua', 'Pokok', 'Protein & Gizi', 'Dapur & Bumbu', 'Energi'];
  const container = document.getElementById('catalog-filters');

  container.innerHTML = categories
    .map((cat) => {
      const count = cat === 'Semua'
        ? COMMODITIES.length
        : COMMODITIES.filter((c) => c.category === cat).length;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === activeCatalogCategory}"
          class="sn-pill-tab tabular"
          data-cat="${escapeHTML(cat)}"
        >${escapeHTML(cat)} (${count})</button>
      `;
    })
    .join('');
}

function renderCommodities() {
  const grid = document.getElementById('commodity-grid');
  const filtered = activeCatalogCategory === 'Semua'
    ? COMMODITIES
    : COMMODITIES.filter((c) => c.category === activeCatalogCategory);

  grid.innerHTML = filtered
    .map((item) => {
      const globalIdx = COMMODITIES.findIndex((c) => c.id === item.id) + 1;
      const idxStr = String(globalIdx).padStart(2, '0');
      const inSim = simSelectedIds.has(item.id);
      const iconSvg = inSim
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>';

      return `
        <article class="commodity-plate ${inSim ? 'is-in-sim' : ''}">
          <div class="commodity-media">
            <img
              src="${item.img}"
              alt="${escapeHTML(item.alt)}"
              width="${item.w}"
              height="${item.h}"
              decoding="async"
            />
            <span class="edge-quota-strip sn-vertical-rl tabular">${escapeHTML(item.strip)}</span>
          </div>
          <div class="commodity-meta-top">
            <span class="commodity-idx tabular">${idxStr}</span>
            <span class="commodity-cat">${escapeHTML(item.category)}</span>
          </div>
          <h3 class="commodity-name">${escapeHTML(item.name)}</h3>
          <p class="commodity-spec">${escapeHTML(item.qty)}</p>
          <div class="commodity-foot">
            <span class="commodity-price tabular">${formatIDR(item.price)}</span>
            <button
              type="button"
              class="commodity-toggle ${inSim ? 'is-added' : ''}"
              data-toggle-item="${escapeHTML(item.id)}"
              aria-pressed="${inSim}"
            >
              ${iconSvg}
              <span>${inSim ? 'Dalam Simulasi' : 'Tambah'}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   4. REGIONAL SVG ALLOCATION CHART + ACCESSIBLE TABLE + DISTRICT LEDGER
   ========================================================================== */
function renderAllocationSVG() {
  const svg = document.getElementById('allocation-svg');
  const W = 680;
  const padL = 148;
  const padR = 112;
  const padT = 18;
  const rowH = 50;
  const maxVal = 2300;
  const plotW = W - padL - padR;

  const gridTicks = [0, 500, 1000, 1500, 2000];
  const gridLines = gridTicks
    .map((val) => {
      const x = padL + (val / maxVal) * plotW;
      return `
        <line x1="${x.toFixed(1)}" y1="8" x2="${x.toFixed(1)}" y2="254" stroke="#C6C8C2" stroke-width="1" stroke-dasharray="2 3" />
        <text x="${x.toFixed(1)}" y="272" text-anchor="middle" font-size="10.5" fill="#636560" font-family="Jost, sans-serif">${val}</text>
      `;
    })
    .join('');

  const rows = DISTRICT_STATS.map((d, idx) => {
    const y = padT + idx * rowH;
    const allocW = (d.allocated / maxVal) * plotW;
    const distW = (d.distributed / maxVal) * plotW;
    const pct = ((d.distributed / d.allocated) * 100).toFixed(1);
    const needsFocus = parseFloat(pct) < 85;
    const barFill = needsFocus ? '#F8D028' : '#0A0A0A';
    const barStroke = needsFocus ? '#0A0A0A' : 'none';

    return `
      <text x="${padL - 12}" y="${y + 20}" text-anchor="end" font-size="12.5" font-weight="500" fill="#0A0A0A" font-family="Jost, sans-serif">${escapeHTML(d.district)}</text>
      <rect x="${padL}" y="${y + 4}" width="${allocW.toFixed(1)}" height="11" fill="#C6C8C2" />
      <rect x="${padL}" y="${y + 18}" width="${distW.toFixed(1)}" height="14" fill="${barFill}" stroke="${barStroke}" stroke-width="${needsFocus ? 1 : 0}" />
      <text x="${(padL + Math.max(allocW, distW) + 10).toFixed(1)}" y="${y + 22}" font-size="11.5" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">${pct.replace('.', ',')}% (${formatInt(d.distributed)})</text>
    `;
  }).join('');

  svg.innerHTML = gridLines + rows;

  const fallbackBody = document.getElementById('district-fallback-body');
  fallbackBody.innerHTML = DISTRICT_STATS.map((d) => {
    const rem = d.allocated - d.distributed;
    const pct = ((d.distributed / d.allocated) * 100).toFixed(1).replace('.', ',');
    return `
      <tr>
        <td><strong>${escapeHTML(d.district)}</strong></td>
        <td class="tabular">${formatInt(d.allocated)}</td>
        <td class="tabular">${formatInt(d.distributed)}</td>
        <td class="tabular">${formatInt(rem)}</td>
        <td class="tabular"><strong>${pct}%</strong></td>
      </tr>
    `;
  }).join('');
}

function renderDistrictLedger() {
  const list = document.getElementById('district-ledger');
  list.innerHTML = DISTRICT_STATS.map((d, i) => {
    const pct = ((d.distributed / d.allocated) * 100).toFixed(1);
    const needsFocus = parseFloat(pct) < 85;
    const isActive = activeDistrictFilter === d.district;
    return `
      <li class="district-ledger-row">
        <button
          type="button"
          class="district-row-btn ${isActive ? 'is-active' : ''}"
          data-filter-district="${escapeHTML(d.district)}"
          aria-pressed="${isActive}"
        >
          <span class="ledger-index tabular">0${i + 1}</span>
          <span>
            <span class="district-row-name">${escapeHTML(d.district)}</span><br />
            <span class="district-row-counts tabular">${formatInt(d.distributed)} / ${formatInt(d.allocated)} KPM</span>
          </span>
          <span class="district-row-pct tabular ${needsFocus ? 'needs-focus' : ''}">${pct.replace('.', ',')}%</span>
        </button>
      </li>
    `;
  }).join('');
}

/* ==========================================================================
   5. BATCH WAREHOUSE TRACKER (OPEN HAIRLINE LEDGER)
   ========================================================================== */
function renderStatusFilters() {
  const statuses = ['Semua', 'Tersalurkan', 'Dalam Pengiriman', 'Terjadwal', 'Menunggu Verifikasi'];
  const container = document.getElementById('status-filter-pills');
  container.innerHTML = statuses
    .map(
      (s) => `
    <button
      type="button"
      role="tab"
      aria-selected="${s === activeStatusFilter}"
      class="sn-pill-tab"
      data-status="${escapeHTML(s)}"
    >${escapeHTML(s)}</button>
  `
    )
    .join('');
}

function renderBatchTable() {
  const body = document.getElementById('batch-table-body');
  const q = trackerSearch.trim().toLowerCase();

  const filtered = WAREHOUSE_BATCHES.filter((b) => {
    const matchStatus = activeStatusFilter === 'Semua' || b.status === activeStatusFilter;
    const matchDistrict = !activeDistrictFilter || b.district === activeDistrictFilter;
    const matchText =
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.district.toLowerCase().includes(q) ||
      b.post.toLowerCase().includes(q);
    return matchStatus && matchDistrict && matchText;
  });

  if (!filtered.length) {
    body.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state-cell">
          <div class="empty-state-wrap">
            <span>Tidak ada batch gudang yang cocok dengan penyaringan aktif.</span>
            <button type="button" class="sn-btn-secondary" id="btn-clear-batch-filter">Tampilkan Semua Batch</button>
          </div>
        </td>
      </tr>
    `;
    const clearBtn = document.getElementById('btn-clear-batch-filter');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        activeStatusFilter = 'Semua';
        activeDistrictFilter = '';
        trackerSearch = '';
        document.getElementById('tracker-search').value = '';
        renderStatusFilters();
        renderDistrictLedger();
        renderBatchTable();
      });
    }
    return;
  }

  body.innerHTML = filtered
    .map((b) => {
      const meta = statusMeta(b.status);
      const pct = Math.round((b.dispatched / b.target) * 100);
      return `
      <tr class="${meta.attention ? 'is-attention' : ''}">
        <td class="tabular"><strong>${escapeHTML(b.id)}</strong></td>
        <td>
          <strong>${escapeHTML(b.district)}</strong>
          <div class="cell-sub">${escapeHTML(b.post)}</div>
        </td>
        <td class="tabular">${formatInt(b.target)}</td>
        <td class="tabular">${formatInt(b.dispatched)}</td>
        <td class="tabular">${pct}%</td>
        <td>
          <span class="sn-status-tag ${meta.cls}">
            <span class="sn-dot ${meta.dot}" aria-hidden="true"></span>
            ${escapeHTML(b.status)}
          </span>
        </td>
        <td class="tabular" style="font-size: 13px; color: var(--sn-muted);">${escapeHTML(b.updated)}</td>
      </tr>
    `;
    })
    .join('');
}

/* ==========================================================================
   6. CITIZEN VERIFICATION LEDGER (LOCALSTORAGE PERSISTED)
   ========================================================================== */
function populateVerifyBatchSelect() {
  const sel = document.getElementById('verify-batch');
  sel.innerHTML = WAREHOUSE_BATCHES.map(
    (b) => `<option value="${escapeHTML(b.id)}">${escapeHTML(b.id)} · ${escapeHTML(b.district)}</option>`
  ).join('');
}

function renderVerificationTable() {
  const reports = loadReports();
  document.getElementById('verify-count-badge').textContent = `${reports.length} Laporan Tercatat`;
  const tbody = document.getElementById('verify-table-body');

  tbody.innerHTML = reports
    .map((r) => {
      const meta = statusMeta(r.condition);
      return `
      <tr class="${meta.attention ? 'is-attention' : ''}">
        <td class="tabular">
          <strong>${escapeHTML(r.batchId)}</strong>
          <div class="cell-sub">${escapeHTML(r.district)}</div>
        </td>
        <td>${escapeHTML(r.reporter)}</td>
        <td>
          <span class="sn-status-tag ${meta.cls}">
            <span class="sn-dot ${meta.dot}" aria-hidden="true"></span>
            ${escapeHTML(r.condition)}
          </span>
        </td>
        <td style="font-size: 14px; color: var(--sn-muted);">${escapeHTML(r.notes)}</td>
      </tr>
    `;
    })
    .join('');
}

/* ==========================================================================
   7. LIVE WIB CLOCK & EVENT BINDINGS
   ========================================================================== */
function startClock() {
  const topClock = document.getElementById('live-clock');
  const footerClock = document.getElementById('footer-clock');

  function tick() {
    const now = new Date();
    const wib = new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
    const formatted = wib.toLocaleTimeString('en-GB', { hour12: false }) + ' WIB';
    if (topClock) topClock.textContent = formatted;
    if (footerClock) footerClock.textContent = formatted;
  }

  tick();
  setInterval(tick, 1000);
}

function bindEvents() {
  /* Tri-band tabs */
  document.getElementById('tab-lookup').addEventListener('click', () => switchTribandTab('lookup'));
  document.getElementById('tab-simulator').addEventListener('click', () => {
    switchTribandTab('simulator');
    renderSimulatorPanel();
  });

  /* Lookup form submit & tier preview */
  document.getElementById('lookup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleLookup(document.getElementById('lookup-input').value, true);
  });

  document.getElementById('lookup-tier').addEventListener('change', () => {
    updateTribandSummary();
  });

  document.getElementById('sample-buttons').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sample]');
    if (!btn) return;
    const nik = btn.dataset.sample;
    document.getElementById('lookup-input').value = nik;
    document.getElementById('lookup-tier').value = 'auto';
    handleLookup(nik, false);
    showToast(`Data KPM ${nik} dimuat.`);
  });

  /* Tri-band primary CTA */
  document.getElementById('btn-triband-action').addEventListener('click', () => {
    if (activeTribandTab === 'lookup') {
      const val = document.getElementById('lookup-input').value;
      handleLookup(val, true);
      if (currentRecord) {
        showToast(`Status terverifikasi: ${currentRecord.head} (${currentRecord.status}).`);
      }
    } else {
      const sim = computeSimulatorSummary();
      showToast(`Simulasi diterapkan: ${sim.items.length} komoditas senilai ${formatIDR(sim.total)}.`);
    }
  });

  /* Package Simulator Controls */
  document.getElementById('sim-tier-discs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sim-tier]');
    if (!btn) return;
    simTier = btn.dataset.simTier;
    simSelectedIds = new Set((TIER_PRESETS[simTier] || TIER_PRESETS.penuh).items);
    renderSimulatorPanel();
    renderCommodities();
  });

  document.getElementById('btn-member-dec').addEventListener('click', () => {
    if (simMembers > 1) {
      simMembers -= 1;
      renderSimulatorPanel();
    }
  });

  document.getElementById('btn-member-inc').addEventListener('click', () => {
    if (simMembers < 10) {
      simMembers += 1;
      renderSimulatorPanel();
    }
  });

  /* Commodity Catalog Filter & Simulator Toggle */
  document.getElementById('catalog-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCatalogCategory = btn.dataset.cat;
    renderCatalogFilters();
    renderCommodities();
  });

  document.getElementById('commodity-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-item]');
    if (!btn) return;
    const id = btn.dataset.toggleItem;
    const item = COMMODITIES.find((c) => c.id === id);
    if (!item) return;

    if (simSelectedIds.has(id)) {
      simSelectedIds.delete(id);
      showToast(`${item.name} dikeluarkan dari simulasi paket.`);
    } else {
      simSelectedIds.add(id);
      showToast(`${item.name} ditambahkan ke simulasi paket.`);
    }

    switchTribandTab('simulator');
    renderSimulatorPanel();
    renderCommodities();
  });

  /* District Ledger Filter */
  document.getElementById('district-ledger').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-district]');
    if (!btn) return;
    const dist = btn.dataset.filterDistrict;
    activeDistrictFilter = activeDistrictFilter === dist ? '' : dist;
    renderDistrictLedger();
    renderBatchTable();
    showToast(
      activeDistrictFilter
        ? `Menampilkan batch khusus Kecamatan ${activeDistrictFilter}.`
        : 'Menampilkan batch seluruh kecamatan.'
    );
  });

  /* Warehouse Batch Filters */
  document.getElementById('status-filter-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-status]');
    if (!btn) return;
    activeStatusFilter = btn.dataset.status;
    renderStatusFilters();
    renderBatchTable();
  });

  document.getElementById('tracker-search').addEventListener('input', (e) => {
    trackerSearch = e.target.value;
    renderBatchTable();
  });

  /* Citizen Verification Form with Focusable Validation Summary */
  document.getElementById('verify-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const errBox = document.getElementById('verify-error');
    const batchId = document.getElementById('verify-batch').value;
    const district = document.getElementById('verify-district').value;
    const reporter = document.getElementById('verify-name').value.trim();
    const condition = document.getElementById('verify-status').value;
    const notes = document.getElementById('verify-notes').value.trim();

    const errors = [];
    if (!reporter) errors.push('Nama warga atau pengurus RT wajib diisi.');
    if (!notes) errors.push('Catatan pemeriksaan fisik paket wajib diisi.');

    if (errors.length) {
      errBox.hidden = false;
      errBox.textContent = errors.join(' ');
      errBox.focus();
      return;
    }

    errBox.hidden = true;
    errBox.textContent = '';

    const reports = loadReports();
    reports.unshift({ batchId, district, reporter, condition, notes });
    saveReports(reports);
    renderVerificationTable();
    document.getElementById('verify-form').reset();
    showToast(`Laporan verifikasi untuk ${batchId} berhasil dicatat.`);
  });

  document.getElementById('btn-reset-reports').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    const errBox = document.getElementById('verify-error');
    errBox.hidden = true;
    errBox.textContent = '';
    renderVerificationTable();
    showToast('Buku besar verifikasi dikembalikan ke catatan awal.');
  });

  /* Civic FAQ Accordion */
  document.getElementById('faq-accordion').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    trigger.setAttribute('aria-expanded', String(!isOpen));
    if (panel) panel.hidden = isOpen;
  });

  /* Active Navigation Highlight */
  document.querySelectorAll('.sn-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.sn-nav a').forEach((a) => a.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderBroadsheetKPIs();
  renderLookupResult(BENEFICIARIES[0], '');
  renderSimulatorPanel();
  renderCatalogFilters();
  renderCommodities();
  renderAllocationSVG();
  renderDistrictLedger();
  renderStatusFilters();
  renderBatchTable();
  populateVerifyBatchSelect();
  renderVerificationTable();
  startClock();
  bindEvents();
});
