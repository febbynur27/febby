# Panduan Deployment - Ruang Belajar

## ✅ Checklist Sebelum Deploy

- [x] Semua file menggunakan path relatif (tidak ada `file:///` atau path absolut)
- [x] Folder `admin/` berisi file admin panel
- [x] Semua link sudah mengarah ke path yang benar
- [x] File `index.html` sebagai entry point
- [x] Tidak ada dependensi eksternal
- [x] Semua fitur sudah diuji di browser lokal

## 📁 Struktur File Final

```
ruang-belajar/
├── index.html              # Landing page (entry point)
├── login.html              # Halaman login
├── register.html           # Halaman registrasi
├── dashboard.html          # Dashboard pengguna
├── materi.html             # Materi pembelajaran
├── latihan.html            # Latihan soal
├── quiz.html               # Quiz interaktif
├── video.html              # Video pembelajaran
├── absensi.html            # Absensi
├── tugas.html              # Tugas
├── nilai.html              # Nilai
├── style.css               # Stylesheet
├── apps.js                 # JavaScript
├── admin/                  # Folder admin panel
│   ├── login.html         # Login admin
│   └── index.html         # Dashboard admin
├── README.md               # Dokumentasi
├── DEPLOYMENT.md           # Panduan deployment
└── .gitignore              # Git ignore file
```

## 🚀 Langkah Deployment

### Metode 1: GitHub Pages

1. **Buat Repository GitHub**
   - Buka [GitHub](https://github.com)
   - Klik "New repository"
   - Nama: `ruang-belajar` (atau nama lain)
   - Pilih Public
   - Jangan centang README, .gitignore, atau license
   - Klik "Create repository"

2. **Upload File ke GitHub**
   
   **Opsi A: Menggunakan GitHub Desktop**
   - Download [GitHub Desktop](https://desktop.github.com/)
   - File > Add Local Repository
   - Pilih folder project
   - Commit & Push

   **Opsi B: Menggunakan Git Command Line**
   ```bash
   cd "C:\Users\Lenovo\Documents\Cursor AI Project"
   git init
   git add .
   git commit -m "Initial commit: Ruang Belajar Platform"
   git branch -M main
   git remote add origin https://github.com/[username]/ruang-belajar.git
   git push -u origin main
   ```

   **Opsi C: Upload Manual**
   - Klik "uploading an existing file" di GitHub
   - Drag & drop semua file
   - Commit changes

3. **Aktifkan GitHub Pages**
   - Buka repository di GitHub
   - Settings > Pages
   - Source: Deploy from a branch
   - Branch: `main` / `/ (root)`
   - Klik Save
   - Tunggu beberapa menit
   - Website akan tersedia di: `https://[username].github.io/ruang-belajar`

### Metode 2: Netlify

1. **Persiapan**
   - Buka [Netlify](https://www.netlify.com/)
   - Login dengan GitHub atau buat akun

2. **Deploy**
   - Klik "Add new site" > "Import an existing project"
   - Pilih "Deploy manually"
   - Drag & drop folder project
   - Atau hubungkan dengan GitHub repository

3. **Hasil**
   - Netlify akan memberikan URL: `https://[random-name].netlify.app`
   - Bisa custom domain jika diperlukan

### Metode 3: Vercel

1. **Persiapan**
   - Buka [Vercel](https://vercel.com/)
   - Login dengan GitHub

2. **Deploy**
   - Klik "Add New Project"
   - Import dari GitHub atau upload folder
   - Klik "Deploy"

3. **Hasil**
   - URL: `https://[project-name].vercel.app`

## 🔗 URL Setelah Deploy

Setelah deployment, website akan memiliki URL seperti:
- GitHub Pages: `https://[username].github.io/ruang-belajar`
- Netlify: `https://[project-name].netlify.app`
- Vercel: `https://[project-name].vercel.app`

## 🔐 Kredensial Setelah Deploy

Kredensial tetap sama setelah deployment:

**Admin Login:**
- URL: `https://[your-url]/admin/login.html`
- Username: `admin`
- Password: `admin123`

**User Login:**
- Buat akun baru melalui halaman registrasi
- Atau gunakan email/password apa saja untuk demo

## ✅ Verifikasi Setelah Deploy

Setelah deployment, pastikan:

1. ✅ Landing page (`index.html`) terbuka dengan benar
2. ✅ Login dan registrasi berfungsi
3. ✅ Dashboard dapat diakses setelah login
4. ✅ Semua menu navigasi berfungsi
5. ✅ Video membuka YouTube dengan benar
6. ✅ Admin panel dapat diakses di `/admin/login.html`
7. ✅ CRUD admin berfungsi
8. ✅ Responsif di mobile dan desktop

## 🐛 Troubleshooting

### Problem: CSS/JS tidak ter-load
**Solusi:** Pastikan path relatif benar. Gunakan `style.css` bukan `/style.css` atau `C:/style.css`

### Problem: Admin panel tidak bisa diakses
**Solusi:** Pastikan folder `admin/` ada dan file `admin/login.html` serta `admin/index.html` ada

### Problem: Link broken setelah deploy
**Solusi:** Pastikan semua link menggunakan path relatif, bukan absolut

### Problem: LocalStorage tidak bekerja
**Solusi:** LocalStorage bekerja di semua browser modern. Pastikan tidak menggunakan mode incognito atau disabled storage

## 📱 Testing

Setelah deployment, test di:
- Desktop browser (Chrome, Firefox, Edge)
- Mobile browser (Chrome Mobile, Safari Mobile)
- Tablet browser

## 🔄 Update Website

Untuk update website setelah deployment:

1. Edit file lokal
2. Commit perubahan
3. Push ke GitHub (jika menggunakan GitHub Pages)
4. Website akan otomatis ter-update

## 📞 Support

Jika ada masalah saat deployment, pastikan:
- Semua file sudah di-upload
- Path relatif sudah benar
- Tidak ada file yang ter-blokir
- Browser support LocalStorage

---

**Selamat! Website Anda siap dibagikan!** 🎉

