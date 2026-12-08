# Portal Bansos Sembako

## Overview
**Portal Bansos Sembako** is a civic digital social aid distribution and public transparency portal. It enables residents and neighborhood coordinators to verify beneficiary allocation by NIK or district, monitor regional distribution KPIs, inspect warehouse batch dispatch statuses, and submit verified field feedback.

## Features
- **NIK & District Lookup Simulator**: Search beneficiary entitlement by 16-digit NIK or district name, complete with one-click sample ID fill buttons covering Distributed, In Transit, Scheduled, and Pending Verification states.
- **Regional Distribution KPIs & SVG Allocation Chart**: Real-time summary of target households, dispatched packages, fulfillment percentage, and an inline SVG comparison chart across five municipal districts.
- **Monthly Household Ration Breakdown**: Visual commodity guide displaying verified staple items from `asset/` (`beras.jpg`, `minyak.webp`, `gula.jpg`, `telor ayam.webp`, `daging sapi.jpg`, `susu.jpg`).
- **Batch Warehouse Tracker**: Searchable logistics manifest with status filter pills (`All`, `Distributed`, `In Transit`, `Scheduled`, `Pending Verification`).
- **Citizen Verification Ledger (`localStorage`)**: Submit field verification reports with instant toast feedback, live table updates, and persistent browser storage.

## Tech Stack
- Semantic HTML5
- Custom Civic CSS3 (Responsive Grid & Flexbox, zero external CSS bundle overhead)
- Vanilla ES6+ JavaScript (`localStorage`, inline SVG data visualization)

## Live Demo
- [https://e6nola.github.io/portal-bansos-sembako/](https://e6nola.github.io/portal-bansos-sembako/)

## Local Run
```bash
git clone https://github.com/E6nola/portal-bansos-sembako.git
cd portal-bansos-sembako
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.
