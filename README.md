# TRKJ.101 — Panduan Fundamental Jurusan TRKJ (Interaktif & Analogi Sederhana)

Web edukasi interaktif untuk orang awam dan calon mahasiswa baru yang ingin memahami jurusan **TRKJ (Teknologi / Teknik Rekayasa Komputer & Jaringan)** dari nol—tanpa bahasa teknis yang membingungkan.

## Fitur Utama
- **Peta Kota Pintar TRKJ:** Penjelasan konsep utama TRKJ lewat analogi kota digital.
- **Perbandingan Jurusan:** Beda TRKJ (D4) vs Teknik Informatika (S1) vs Sistem Informasi (S1) vs TKJ (SMK).
- **5 Lab Simulasi Interaktif:**
  1. **Dapur Komputer (Hardware & OS):** Simulasi CPU Core, RAM, dan HDD vs SSD.
  2. **Pengalamatan Jaringan:** Lacak paket data melalui DNS, Switch, dan Router (dengan simulasi jalur putus).
  3. **Protokol TCP vs UDP & Bandwidth vs Ping:** Adu kurir dokumen vs video call & simulator lebar jalan tol.
  4. **Keamanan Siber:** Simulasi mengintip Wi-Fi kafe (HTTP vs HTTPS) dan mengatur Firewall.
  5. **Server, Linux CLI & Cloud:** Terminal Linux ramah awam + simulasi Cloud Auto-Scaling.
- **Mitos vs Fakta & Peta Karir Lulusan TRKJ**
- **Kuis Cek Cocoklogi TRKJ**
- **Kamus Bahasa Manusia (Glosarium Interaktif)**

## Menjalankan di Lokal
```bash
npm install
npm run dev
```

## Build Produksi
```bash
npm run build
```
Hasil build berada di folder `dist/` (sudah dikonfigurasi untuk Netlify lewat `netlify.toml`, maupun dapat dijalankan sebagai single-file HTML).

## Deploy ke GitHub & Netlify
### 1. Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit: TRKJ.101 interactive learning web"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

### 2. Deploy ke Netlify
- **Otomatis dari GitHub:** Buka [app.netlify.com](https://app.netlify.com) → *Add new site* → *Import an existing project* → pilih repo GitHub. Konfigurasi `netlify.toml` otomatis terbaca (`build: npm run build`, `publish: dist`).
- **Atau via Drag & Drop:** Jalankan `npm run build` lalu drag folder `dist/` ke [app.netlify.com/drop](https://app.netlify.com/drop).
