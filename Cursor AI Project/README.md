# Ruang Belajar - Platform Pembelajaran Online

Platform pembelajaran online berbasis web yang lengkap dengan fitur materi, latihan soal, quiz, video pembelajaran, absensi, tugas, dan nilai. Dilengkapi dengan admin panel untuk mengelola konten pembelajaran.

## 🚀 Fitur Utama

### Untuk Siswa
- **Landing Page** - Halaman perkenalan aplikasi
- **Login & Registrasi** - Sistem autentikasi sederhana
- **Dashboard** - Ringkasan progress belajar
- **Materi Pembelajaran** - Materi lengkap dengan teks terstruktur, ringkasan, dan contoh soal
- **Latihan Soal** - Soal pilihan ganda dengan validasi dan skor
- **Quiz Interaktif** - Quiz dengan timer dan evaluasi hasil
- **Video Pembelajaran** - Video YouTube yang dapat diputar langsung
- **Absensi** - Daftar hadir harian
- **Tugas** - Lihat dan kumpulkan tugas
- **Nilai** - Pantau nilai dan progress belajar

### Untuk Admin
- **Admin Panel** - Dashboard admin dengan statistik
- **CRUD Materi** - Tambah, edit, hapus materi
- **CRUD Soal** - Tambah, edit, hapus soal latihan
- **CRUD Quiz** - Tambah, edit, hapus quiz
- **CRUD Video** - Tambah, edit, hapus video YouTube
- **CRUD Tugas** - Tambah, edit, hapus tugas
- **Kelola Absensi** - Lihat dan hapus data absensi
- **CRUD Nilai** - Tambah, edit, hapus nilai

## 📁 Struktur File

```
.
├── index.html              # Landing page (entry point)
├── login.html              # Halaman login
├── register.html           # Halaman registrasi
├── dashboard.html          # Dashboard pengguna
├── materi.html             # Halaman materi pembelajaran
├── latihan.html            # Halaman latihan soal
├── quiz.html               # Halaman quiz
├── video.html              # Halaman video pembelajaran
├── absensi.html            # Halaman absensi
├── tugas.html              # Halaman tugas
├── nilai.html              # Halaman nilai
├── style.css               # Stylesheet utama
├── apps.js                 # JavaScript utama
├── admin/                   # Folder admin panel
│   ├── login.html          # Login admin
│   └── index.html          # Dashboard admin
└── README.md               # Dokumentasi
```

## 🛠️ Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan animasi
- **JavaScript (Vanilla)** - Logika aplikasi
- **LocalStorage** - Penyimpanan data (tanpa backend)

## 📦 Deployment

Website ini siap untuk di-deploy ke hosting statis tanpa backend. Semua file menggunakan path relatif dan tidak ada dependensi eksternal.

### GitHub Pages (Recommended)

1. Buat repository baru di GitHub (contoh: `ruang-belajar`)
2. Upload semua file ke repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/[username]/ruang-belajar.git
   git push -u origin main
   ```
3. Buka repository di GitHub
4. Klik **Settings** > **Pages**
5. Di bagian **Source**, pilih:
   - Branch: `main`
   - Folder: `/ (root)`
6. Klik **Save**
7. Website akan tersedia di: `https://[username].github.io/ruang-belajar`

**Catatan:** GitHub Pages mungkin memerlukan beberapa menit untuk deploy. Link akan muncul di halaman Settings > Pages.

### Netlify

1. Buka [Netlify](https://www.netlify.com/)
2. Login dengan GitHub atau buat akun baru
3. Klik **Add new site** > **Import an existing project**
4. Pilih **Deploy manually** atau hubungkan dengan GitHub
5. Drag & drop folder project ke area upload
6. Website akan otomatis ter-deploy
7. Netlify akan memberikan URL seperti: `https://[random-name].netlify.app`

### Vercel

1. Buka [Vercel](https://vercel.com/)
2. Login dengan GitHub atau buat akun baru
3. Klik **Add New Project**
4. Import project dari GitHub atau upload folder
5. Klik **Deploy**
6. Website akan otomatis ter-deploy
7. Vercel akan memberikan URL seperti: `https://[project-name].vercel.app`

### Cloudflare Pages

1. Buka [Cloudflare Pages](https://pages.cloudflare.com/)
2. Login dengan akun Cloudflare
3. Klik **Create a project**
4. Connect dengan GitHub atau upload folder
5. Klik **Save and Deploy**
6. Website akan tersedia di: `https://[project-name].pages.dev`

## 🔐 Kredensial Default

### User Login
- Buat akun baru melalui halaman registrasi
- Atau gunakan email dan password apa saja (untuk demo)

### Admin Login
- **Username:** `admin`
- **Password:** `admin123`
- **URL:** `/admin/login.html`

## 📝 Cara Menggunakan

### Sebagai Siswa
1. Buka `index.html` (landing page)
2. Klik "Daftar" untuk membuat akun baru
3. Atau klik "Masuk" jika sudah punya akun
4. Setelah login, akses semua fitur dari dashboard

### Sebagai Admin
1. Buka `/admin/login.html`
2. Login dengan kredensial admin
3. Kelola konten pembelajaran dari dashboard admin

## ✨ Fitur Khusus

### Video Pembelajaran
- Video membuka YouTube di tab baru
- Mendukung format:
  - `https://www.youtube.com/watch?v=VIDEO_ID`
  - `https://youtu.be/VIDEO_ID`
  - Video ID saja

### Admin Panel
- URL khusus: `/admin/login.html`
- CRUD lengkap untuk semua data
- Data disimpan di LocalStorage browser

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📱 Responsive Design

Website dirancang responsif dan dapat diakses dari:
- Desktop
- Tablet
- Mobile

## 🔧 Catatan Teknis

- **Tidak memerlukan backend** - Semua data disimpan di LocalStorage
- **Path relatif** - Semua path menggunakan relatif (tidak ada path absolut)
- **Tanpa dependensi** - Tidak memerlukan library eksternal
- **Siap deploy** - Dapat langsung di-deploy ke hosting statis

## 📄 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan presentasi.

## 👥 Kontributor

Dibuat dengan ❤️ untuk memudahkan proses pembelajaran online.

---

**Selamat menggunakan Ruang Belajar!** 🎓

