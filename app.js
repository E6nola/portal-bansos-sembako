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
    schedule: '10 Dec 2026 · 08:30–11:30 WIB',
    packageTier: 'Paket Sembako Penuh (6 Items)',
    status: 'Distributed'
  },
  {
    nik: '3374112408910002',
    head: 'Ahmad Fauzi',
    district: 'Banyumanik',
    subdistrict: 'Srondol Wetan',
    batchId: 'BCH-BYM-042',
    post: 'Gudang Posko Kecamatan Banyumanik',
    schedule: '11 Dec 2026 · 09:00–13:00 WIB',
    packageTier: 'Paket Sembako Penuh (6 Items)',
    status: 'In Transit'
  },
  {
    nik: '3374060903790007',
    head: 'Ratna Dewi',
    district: 'Pedurungan',
    subdistrict: 'Tlogosari Kulon',
    batchId: 'BCH-PDR-043',
    post: 'Aula RW 08 Tlogosari',
    schedule: '12 Dec 2026 · 08:00–12:00 WIB',
    packageTier: 'Paket Sembako Prioritas',
    status: 'Scheduled'
  },
  {
    nik: '3374101711840009',
    head: 'Hendra Wijaya',
    district: 'Tembalang',
    subdistrict: 'Sendangmulyo',
    batchId: 'BCH-TMB-045',
    post: 'Posko Terpadu Sendangmulyo',
    schedule: 'Pending RT Re-verification',
    packageTier: 'Paket Sembako Reguler',
    status: 'Pending Verification'
  },
  {
    nik: '3374081506820003',
    head: 'Yusuf Pranoto',
    district: 'Candisari',
    subdistrict: 'Jatingaleh',
    batchId: 'BCH-CND-044',
    post: 'Balai Warga Jatingaleh',
    schedule: '10 Dec 2026 · 13:00–16:00 WIB',
    packageTier: 'Paket Sembako Penuh (6 Items)',
    status: 'Distributed'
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
  { id: 'BCH-SMG-041', district: 'Semarang Tengah', post: 'Balai Kelurahan Sekayu', target: 480, dispatched: 480, status: 'Distributed', updated: 'Today, 09:40' },
  { id: 'BCH-BYM-042', district: 'Banyumanik', post: 'Posko Srondol Wetan', target: 620, dispatched: 410, status: 'In Transit', updated: 'Today, 10:15' },
  { id: 'BCH-PDR-043', district: 'Pedurungan', post: 'Aula RW 08 Tlogosari', target: 750, dispatched: 0, status: 'Scheduled', updated: 'Today, 08:00' },
  { id: 'BCH-CND-044', district: 'Candisari', post: 'Balai Warga Jatingaleh', target: 420, dispatched: 420, status: 'Distributed', updated: 'Yesterday, 16:20' },
  { id: 'BCH-TMB-045', district: 'Tembalang', post: 'Posko Sendangmulyo', target: 540, dispatched: 190, status: 'Pending Verification', updated: 'Today, 11:05' },
  { id: 'BCH-PDR-046', district: 'Pedurungan', post: 'Gudang Logistik Penggaron', target: 510, dispatched: 510, status: 'Distributed', updated: 'Yesterday, 15:10' }
];

const COMMODITIES = [
  { name: 'Medium Rice (Beras)', qty: '5 Kg / household', img: 'asset/beras.jpg' },
  { name: 'Cooking Oil (Minyak)', qty: '2 Liters / household', img: 'asset/minyak.webp' },
  { name: 'Granulated Sugar (Gula)', qty: '1 Kg / household', img: 'asset/gula.jpg' },
  { name: 'Chicken Eggs (Telur)', qty: '1 Kg / household', img: 'asset/telor%20ayam.webp' },
  { name: 'Fresh Beef (Daging)', qty: '0.5 Kg / priority', img: 'asset/daging%20sapi.jpg' },
  { name: 'UHT Milk (Susu)', qty: '1 Liter / child tier', img: 'asset/susu.jpg' }
];

const DEFAULT_REPORTS = [
  {
    batchId: 'BCH-SMG-041',
    district: 'Semarang Tengah',
    reporter: 'Dewi Kartika (RW 02)',
    condition: 'Verified Complete',
    notes: 'All 480 rice & oil parcels weighed and verified at Sekayu post.'
  },
  {
    batchId: 'BCH-CND-044',
    district: 'Candisari',
    reporter: 'Haryanto (RT 05)',
    condition: 'Verified Complete',
    notes: 'Pickup queue cleared cleanly before 15:30 WIB with QR receipts.'
  }
];

let activeStatusFilter = 'All';
let trackerSearch = '';
let toastTimer = null;

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function statusClass(status) {
  if (status === 'Distributed' || status === 'Verified Complete') return 'status-distributed';
  if (status === 'In Transit') return 'status-transit';
  if (status === 'Scheduled' || status === 'Schedule Delay') return 'status-scheduled';
  return 'status-hold';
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
    // Ignore storage issues
  }
}

function renderLookupResult(record, query) {
  const box = document.getElementById('lookup-result');
  if (!record) {
    box.innerHTML = `
      <div class="result-header">
        <div>
          <strong>No Matching Beneficiary Record</strong>
          <div style="font-size:0.82rem;color:#4B5E55;">Query "${escapeHTML(query)}" did not match an active NIK or district batch.</div>
        </div>
        <span class="status-badge status-hold">Not Found</span>
      </div>
      <p style="margin:0;font-size:0.84rem;color:#4B5E55;">Use one of the sample NIK buttons on the left or enter a Semarang district name (e.g. Banyumanik, Pedurungan).</p>
    `;
    return;
  }

  box.innerHTML = `
    <div class="result-header">
      <div>
        <div class="eyebrow">Matched Household Allocation</div>
        <strong style="font-size:1.05rem;">${escapeHTML(record.head)}</strong>
        <div class="mono-num" style="font-size:0.8rem;color:#4B5E55;">NIK ${escapeHTML(record.nik)}</div>
      </div>
      <span class="status-badge ${statusClass(record.status)}">${escapeHTML(record.status)}</span>
    </div>
    <div class="result-meta">
      <div class="meta-item"><span>District / Subdistrict</span><strong>${escapeHTML(record.district)} · ${escapeHTML(record.subdistrict)}</strong></div>
      <div class="meta-item"><span>Assigned Batch</span><strong class="mono-num">${escapeHTML(record.batchId)}</strong></div>
      <div class="meta-item"><span>Pickup Post</span><strong>${escapeHTML(record.post)}</strong></div>
      <div class="meta-item"><span>Dispatch Window</span><strong>${escapeHTML(record.schedule)}</strong></div>
    </div>
    <div style="margin-top:10px;font-size:0.82rem;color:#4B5E55;">
      Entitlement: <strong>${escapeHTML(record.packageTier)}</strong>
    </div>
  `;
}

function handleLookup(queryText) {
  const q = queryText.trim().toLowerCase();
  if (!q) {
    renderLookupResult(BENEFICIARIES[0], '');
    return;
  }
  const match = BENEFICIARIES.find(
    (b) => b.nik.toLowerCase() === q ||
      b.nik.toLowerCase().includes(q) ||
      b.district.toLowerCase().includes(q) ||
      b.head.toLowerCase().includes(q)
  );
  renderLookupResult(match, queryText);
}

function renderKPIs() {
  const totalAlloc = DISTRICT_STATS.reduce((s, d) => s + d.allocated, 0);
  const totalDist = DISTRICT_STATS.reduce((s, d) => s + d.distributed, 0);
  const rate = ((totalDist / totalAlloc) * 100).toFixed(1);
  const activeBatches = WAREHOUSE_BATCHES.length;

  document.getElementById('kpi-grid').innerHTML = `
    <article class="kpi-card">
      <div class="kpi-label">Target Households</div>
      <div class="kpi-value mono-num">${totalAlloc.toLocaleString('en-US')}</div>
      <div class="kpi-sub">5 active districts</div>
    </article>
    <article class="kpi-card">
      <div class="kpi-label">Packages Distributed</div>
      <div class="kpi-value mono-num">${totalDist.toLocaleString('en-US')}</div>
      <div class="kpi-sub">Verified at local posko</div>
    </article>
    <article class="kpi-card">
      <div class="kpi-label">Fulfillment Rate</div>
      <div class="kpi-value mono-num">${rate}%</div>
      <div class="kpi-sub">Cycle Q4 target: 95.0%</div>
    </article>
    <article class="kpi-card">
      <div class="kpi-label">Tracked Batches</div>
      <div class="kpi-value mono-num">${activeBatches}</div>
      <div class="kpi-sub">Live warehouse manifest</div>
    </article>
  `;
}

function renderAllocationSVG() {
  const svg = document.getElementById('allocation-svg');
  const W = 640;
  const H = 260;
  const padL = 132;
  const padR = 54;
  const padT = 16;
  const rowH = 44;
  const maxVal = 2300;
  const plotW = W - padL - padR;

  const rows = DISTRICT_STATS.map((d, idx) => {
    const y = padT + idx * rowH;
    const allocW = (d.allocated / maxVal) * plotW;
    const distW = (d.distributed / maxVal) * plotW;
    const pct = Math.round((d.distributed / d.allocated) * 100);
    return `
      <text x="${padL - 10}" y="${y + 18}" text-anchor="end" font-size="11.5" font-weight="600" fill="#0F1F18">${escapeHTML(d.district)}</text>
      <rect x="${padL}" y="${y + 4}" width="${allocW.toFixed(1)}" height="12" rx="3" fill="#CBD5E1" />
      <rect x="${padL}" y="${y + 18}" width="${distW.toFixed(1)}" height="12" rx="3" fill="#166534" />
      <text x="${(padL + Math.max(allocW, distW) + 8).toFixed(1)}" y="${y + 21}" font-size="11" fill="#4B5E55" font-family="Cascadia Mono, Consolas, monospace">${pct}%</text>
    `;
  }).join('');

  svg.innerHTML = rows;
}

function renderCommodities() {
  const grid = document.getElementById('commodity-grid');
  grid.innerHTML = COMMODITIES.map((item) => `
    <div class="commodity-item">
      <img src="${item.img}" alt="${escapeHTML(item.name)}" loading="lazy" />
      <div>
        <div class="commodity-name">${escapeHTML(item.name)}</div>
        <div class="commodity-qty">${escapeHTML(item.qty)}</div>
      </div>
    </div>
  `).join('');
}

function renderStatusFilters() {
  const statuses = ['All', 'Distributed', 'In Transit', 'Scheduled', 'Pending Verification'];
  const container = document.getElementById('status-filter-pills');
  container.innerHTML = statuses.map((s) => `
    <button type="button" role="tab" aria-selected="${s === activeStatusFilter}"
      class="filter-pill ${s === activeStatusFilter ? 'active' : ''}"
      data-status="${escapeHTML(s)}">${escapeHTML(s)}</button>
  `).join('');
}

function renderBatchTable() {
  const body = document.getElementById('batch-table-body');
  const q = trackerSearch.trim().toLowerCase();

  const filtered = WAREHOUSE_BATCHES.filter((b) => {
    const matchStatus = activeStatusFilter === 'All' || b.status === activeStatusFilter;
    const matchText = !q ||
      b.id.toLowerCase().includes(q) ||
      b.district.toLowerCase().includes(q) ||
      b.post.toLowerCase().includes(q);
    return matchStatus && matchText;
  });

  if (!filtered.length) {
    body.innerHTML = '<tr><td colspan="6">No warehouse batches match the selected filter.</td></tr>';
    return;
  }

  body.innerHTML = filtered.map((b) => `
    <tr>
      <td class="mono-num"><strong>${escapeHTML(b.id)}</strong></td>
      <td>
        <strong>${escapeHTML(b.district)}</strong>
        <div style="font-size:0.78rem;color:#4B5E55;">${escapeHTML(b.post)}</div>
      </td>
      <td class="mono-num">${b.target}</td>
      <td class="mono-num">${b.dispatched}</td>
      <td><span class="status-badge ${statusClass(b.status)}">${escapeHTML(b.status)}</span></td>
      <td style="font-size:0.8rem;color:#4B5E55;">${escapeHTML(b.updated)}</td>
    </tr>
  `).join('');
}

function populateVerifyBatchSelect() {
  const sel = document.getElementById('verify-batch');
  sel.innerHTML = WAREHOUSE_BATCHES.map((b) =>
    `<option value="${escapeHTML(b.id)}">${escapeHTML(b.id)} — ${escapeHTML(b.district)}</option>`
  ).join('');
}

function renderVerificationTable() {
  const reports = loadReports();
  document.getElementById('verify-count-badge').textContent = `${reports.length} reports logged`;
  const tbody = document.getElementById('verify-table-body');
  tbody.innerHTML = reports.map((r) => `
    <tr>
      <td class="mono-num"><strong>${escapeHTML(r.batchId)}</strong><div style="font-size:0.74rem;color:#4B5E55;">${escapeHTML(r.district)}</div></td>
      <td>${escapeHTML(r.reporter)}</td>
      <td><span class="status-badge ${statusClass(r.condition)}">${escapeHTML(r.condition)}</span></td>
      <td style="font-size:0.82rem;color:#4B5E55;">${escapeHTML(r.notes)}</td>
    </tr>
  `).join('');
}

function startClock() {
  const el = document.getElementById('live-clock');
  function tick() {
    const now = new Date();
    const wib = new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
    el.textContent = wib.toLocaleTimeString('en-GB', { hour12: false }) + ' WIB';
  }
  tick();
  setInterval(tick, 1000);
}

function bindEvents() {
  document.getElementById('lookup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleLookup(document.getElementById('lookup-input').value);
  });

  document.getElementById('sample-buttons').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sample]');
    if (!btn) return;
    const nik = btn.dataset.sample;
    document.getElementById('lookup-input').value = nik;
    handleLookup(nik);
  });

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

  document.getElementById('verify-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const batchId = document.getElementById('verify-batch').value;
    const district = document.getElementById('verify-district').value;
    const reporter = document.getElementById('verify-name').value.trim();
    const condition = document.getElementById('verify-status').value;
    const notes = document.getElementById('verify-notes').value.trim();
    if (!reporter || !notes) return;

    const reports = loadReports();
    reports.unshift({ batchId, district, reporter, condition, notes });
    saveReports(reports);
    renderVerificationTable();
    document.getElementById('verify-form').reset();
    showToast(`Verification logged for ${batchId}.`);
  });

  document.getElementById('btn-reset-reports').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    renderVerificationTable();
    showToast('Citizen verification ledger reset to default audit entries.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderLookupResult(BENEFICIARIES[0], '');
  renderKPIs();
  renderAllocationSVG();
  renderCommodities();
  renderStatusFilters();
  renderBatchTable();
  populateVerifyBatchSelect();
  renderVerificationTable();
  startClock();
  bindEvents();
});
