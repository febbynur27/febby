// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAuth();
    
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Admin login form handler
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }
    
    // Load user info on dashboard and materi pages
    loadUserInfo();
    
    // Initialize admin panel
    const currentPath = window.location.pathname;
    if (currentPath.includes('admin/index.html') || currentPath.includes('admin.html') || 
        (currentPath.includes('/admin/') && currentPath.endsWith('index.html'))) {
        initAdminPanel();
    }
});

// Initialize users storage if not exists
function initUsersStorage() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Get all users
function getUsers() {
    initUsersStorage();
    return JSON.parse(localStorage.getItem('users'));
}

// Save user
function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

// Find user by email
function findUserByEmail(email) {
    const users = getUsers();
    return users.find(user => user.email === email);
}

// Handle register form submission
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showMessage('Mohon lengkapi semua field!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password minimal 6 karakter!', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Password dan konfirmasi password tidak cocok!', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showMessage('Anda harus menyetujui Syarat & Ketentuan!', 'error');
        return;
    }
    
    // Check if email already exists
    if (findUserByEmail(email)) {
        showMessage('Email sudah terdaftar! Silakan gunakan email lain atau login.', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password, // In real app, this should be hashed
        createdAt: new Date().toISOString()
    };
    
    // Save user
    saveUser(newUser);
    
    // Show success message
    showMessage('Akun berhasil dibuat! Mengarahkan ke halaman login...', 'success');
    
        // Redirect to login after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Validation
    if (!email || !password) {
        showMessage('Mohon isi email dan password dengan benar!', 'error');
        return;
    }
    
    // Find user
    const user = findUserByEmail(email);
    
    if (!user) {
        showMessage('Email tidak terdaftar! Silakan daftar terlebih dahulu.', 'error');
        return;
    }
    
    if (user.password !== password) {
        showMessage('Password salah!', 'error');
        return;
    }
    
    // Store user info in session
    const userData = {
        id: user.id,
        email: user.email,
        name: user.name,
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    
    if (remember) {
        localStorage.setItem('rememberMe', 'true');
    }
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html';
}

// Show message function
function showMessage(message, type = 'info') {
    // Remove existing message
    const existingMessage = document.querySelector('.message-box');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageBox = document.createElement('div');
    messageBox.className = `message-box message-${type}`;
    messageBox.textContent = message;
    
    // Add to page
    document.body.appendChild(messageBox);
    
    // Show with animation
    setTimeout(() => {
        messageBox.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageBox.classList.remove('show');
        setTimeout(() => {
            messageBox.remove();
        }, 300);
    }, 3000);
}

// Check authentication status
function checkAuth() {
    const userData = localStorage.getItem('userData');
    const currentPage = window.location.pathname.split('/').pop();
    const protectedPages = ['dashboard.html', 'materi.html', 'latihan.html', 'quiz.html', 'video.html', 'absensi.html', 'tugas.html', 'nilai.html'];
    
    // If on login/register page and already logged in, redirect to dashboard
    if ((currentPage === 'login.html' || currentPage === 'register.html') && userData) {
        window.location.href = 'dashboard.html';
    }
    
    // Landing page can be accessed without login, but if logged in, can redirect to dashboard
    // (commented out to allow landing page to be entry point)
    // if (currentPage === 'landing.html' && userData) {
    //     window.location.href = 'dashboard.html';
    // }
    
    // If on protected pages and not logged in, redirect to index.html (landing page)
    if (protectedPages.includes(currentPage) && !userData) {
        window.location.href = 'index.html';
    }
}

// Load user information
function loadUserInfo() {
    const userData = localStorage.getItem('userData');
    
    if (userData) {
        const user = JSON.parse(userData);
        const userNameElements = document.querySelectorAll('#userName, #dashboardUserName, #userNameMateri, #userNameLatihan, #userNameQuiz, #userNameVideo, #userNameAbsensi, #userNameTugas, #userNameNilai');
        
        userNameElements.forEach(element => {
            if (element) {
                element.textContent = user.name.charAt(0).toUpperCase() + user.name.slice(1);
            }
        });
    }
}

// Logout functionality
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        localStorage.removeItem('userData');
        localStorage.removeItem('rememberMe');
        window.location.href = 'index.html';
    }
}

// Navigation functions
function goToDashboard() {
    window.location.href = 'dashboard.html';
}

function goToMateri(subject) {
    // Store selected subject
    localStorage.setItem('selectedSubject', subject);
    window.location.href = 'materi.html';
}

// Load materi content
function loadMateri(subject, title) {
    // Update active state
    const materiItems = document.querySelectorAll('.materi-item');
    materiItems.forEach(item => {
        item.classList.remove('active');
    });
    
    event.currentTarget.classList.add('active');
    
    // Update materi title
    const materiTitle = document.getElementById('materiTitle');
    const currentMateriTitle = document.getElementById('currentMateriTitle');
    
    if (materiTitle) materiTitle.textContent = title;
    if (currentMateriTitle) currentMateriTitle.textContent = title;
    
    // Update materi content based on subject and title
    updateMateriContent(subject, title);
}

// Data mata pelajaran dan materi
const subjectData = {
    'matematika': {
        name: 'Matematika',
        emoji: '📚',
        materi: [
            { title: 'Aljabar Dasar', duration: '30 menit', completed: true },
            { title: 'Geometri', duration: '45 menit', completed: true },
            { title: 'Kalkulus', duration: '60 menit', completed: false },
            { title: 'Trigonometri', duration: '40 menit', completed: false },
            { title: 'Statistika', duration: '35 menit', completed: false }
        ]
    },
    'fisika': {
        name: 'Fisika',
        emoji: '⚛️',
        materi: [
            { title: 'Mekanika', duration: '50 menit', completed: true },
            { title: 'Termodinamika', duration: '40 menit', completed: false },
            { title: 'Optik', duration: '35 menit', completed: false },
            { title: 'Listrik Magnet', duration: '45 menit', completed: false }
        ]
    },
    'kimia': {
        name: 'Kimia',
        emoji: '🧪',
        materi: [
            { title: 'Stoikiometri', duration: '35 menit', completed: false },
            { title: 'Reaksi Kimia', duration: '40 menit', completed: false },
            { title: 'Kimia Organik', duration: '50 menit', completed: false }
        ]
    },
    'biologi': {
        name: 'Biologi',
        emoji: '🔬',
        materi: [
            { title: 'Sel dan Organel', duration: '30 menit', completed: false },
            { title: 'Genetika', duration: '45 menit', completed: false },
            { title: 'Ekologi', duration: '40 menit', completed: false }
        ]
    },
    'bahasa-indonesia': {
        name: 'Bahasa Indonesia',
        emoji: '📖',
        materi: [
            { title: 'Sastra Indonesia', duration: '35 menit', completed: true },
            { title: 'Puisi dan Prosa', duration: '30 menit', completed: false },
            { title: 'Drama', duration: '40 menit', completed: false },
            { title: 'Eksposisi', duration: '35 menit', completed: false }
        ]
    },
    'bahasa-inggris': {
        name: 'Bahasa Inggris',
        emoji: '🌐',
        materi: [
            { title: 'Present Tense', duration: '25 menit', completed: true },
            { title: 'Past Tense', duration: '25 menit', completed: true },
            { title: 'Future Tense', duration: '25 menit', completed: false },
            { title: 'Reading Comprehension', duration: '40 menit', completed: false }
        ]
    },
    'sejarah': {
        name: 'Sejarah',
        emoji: '🏛️',
        materi: [
            { title: 'Proklamasi Kemerdekaan', duration: '30 menit', completed: true },
            { title: 'Sejarah Indonesia Kuno', duration: '40 menit', completed: false },
            { title: 'Kolonialisme', duration: '45 menit', completed: false }
        ]
    },
    'geografi': {
        name: 'Geografi',
        emoji: '🌍',
        materi: [
            { title: 'Geografi Fisik', duration: '35 menit', completed: true },
            { title: 'Geografi Sosial', duration: '40 menit', completed: false },
            { title: 'Peta dan Atlas', duration: '30 menit', completed: false }
        ]
    },
    'ekonomi': {
        name: 'Ekonomi',
        emoji: '💰',
        materi: [
            { title: 'Ekonomi Mikro', duration: '45 menit', completed: false },
            { title: 'Ekonomi Makro', duration: '50 menit', completed: false },
            { title: 'Akuntansi Dasar', duration: '40 menit', completed: false }
        ]
    },
    'sosiologi': {
        name: 'Sosiologi',
        emoji: '👥',
        materi: [
            { title: 'Interaksi Sosial', duration: '35 menit', completed: false },
            { title: 'Struktur Masyarakat', duration: '40 menit', completed: false },
            { title: 'Perubahan Sosial', duration: '45 menit', completed: false }
        ]
    },
    'ppkn': {
        name: 'PPKN',
        emoji: '🇮🇩',
        materi: [
            { title: 'Pancasila', duration: '30 menit', completed: true },
            { title: 'UUD 1945', duration: '40 menit', completed: false },
            { title: 'NKRI', duration: '35 menit', completed: false }
        ]
    },
    'seni-budaya': {
        name: 'Seni Budaya',
        emoji: '🎨',
        materi: [
            { title: 'Seni Rupa', duration: '35 menit', completed: false },
            { title: 'Musik', duration: '30 menit', completed: false },
            { title: 'Tari Tradisional', duration: '40 menit', completed: false }
        ]
    }
};

// Data deskripsi dan topik materi
const materiContent = {
    'Aljabar Dasar': {
        desc: 'Pelajari dasar-dasar aljabar termasuk operasi bilangan, persamaan linear, dan sistem persamaan. Materi ini akan membantu kamu memahami konsep matematika yang fundamental.',
        topics: ['Pengenalan Aljabar', 'Operasi Bilangan', 'Persamaan Linear', 'Sistem Persamaan', 'Latihan Soal']
    },
    'Geometri': {
        desc: 'Eksplorasi bentuk, ukuran, dan sifat-sifat ruang. Pelajari tentang sudut, segitiga, lingkaran, dan transformasi geometri.',
        topics: ['Pengenalan Geometri', 'Sudut dan Garis', 'Segitiga dan Segiempat', 'Lingkaran', 'Transformasi Geometri']
    },
    'Kalkulus': {
        desc: 'Pahami konsep limit, turunan, dan integral. Materi ini penting untuk memahami perubahan dan akumulasi dalam matematika.',
        topics: ['Konsep Limit', 'Turunan', 'Aplikasi Turunan', 'Integral', 'Aplikasi Integral']
    },
    'Trigonometri': {
        desc: 'Pelajari fungsi trigonometri, identitas, dan aplikasinya dalam menyelesaikan masalah geometri dan fisika.',
        topics: ['Sudut dan Radian', 'Fungsi Trigonometri', 'Identitas Trigonometri', 'Persamaan Trigonometri', 'Aplikasi']
    },
    'Statistika': {
        desc: 'Pahami pengumpulan, analisis, dan interpretasi data. Pelajari mean, median, modus, dan distribusi data.',
        topics: ['Pengumpulan Data', 'Ukuran Pemusatan', 'Ukuran Penyebaran', 'Distribusi Data', 'Probabilitas']
    },
    'Mekanika': {
        desc: 'Pelajari gerak benda dan gaya yang mempengaruhinya. Termasuk kinematika, dinamika, dan hukum Newton.',
        topics: ['Kinematika', 'Dinamika', 'Hukum Newton', 'Energi dan Momentum', 'Gerak Rotasi']
    },
    'Termodinamika': {
        desc: 'Eksplorasi hubungan antara panas, kerja, dan energi. Pahami hukum-hukum termodinamika dan aplikasinya.',
        topics: ['Suhu dan Kalor', 'Hukum Termodinamika Pertama', 'Hukum Termodinamika Kedua', 'Entropi', 'Mesin Kalor']
    },
    'Optik': {
        desc: 'Pelajari sifat-sifat cahaya, pemantulan, pembiasan, dan aplikasinya dalam kehidupan sehari-hari.',
        topics: ['Sifat Cahaya', 'Pemantulan', 'Pembiasan', 'Lensa', 'Alat Optik']
    },
    'Listrik Magnet': {
        desc: 'Pahami konsep listrik statis, arus listrik, medan magnet, dan induksi elektromagnetik.',
        topics: ['Listrik Statis', 'Arus Listrik', 'Medan Magnet', 'Induksi', 'Rangkaian']
    },
    'Stoikiometri': {
        desc: 'Pelajari perhitungan kimia berdasarkan persamaan reaksi. Pahami konsep mol, massa, dan volume dalam reaksi kimia.',
        topics: ['Konsep Mol', 'Massa Atom dan Molekul', 'Persamaan Reaksi', 'Perhitungan Stoikiometri', 'Larutan dan Konsentrasi']
    },
    'Reaksi Kimia': {
        desc: 'Pelajari berbagai jenis reaksi kimia, faktor-faktor yang mempengaruhi, dan laju reaksi.',
        topics: ['Jenis Reaksi', 'Persamaan Reaksi', 'Laju Reaksi', 'Kesetimbangan', 'Katalis']
    },
    'Kimia Organik': {
        desc: 'Eksplorasi senyawa karbon, hidrokarbon, gugus fungsi, dan reaksi organik.',
        topics: ['Senyawa Karbon', 'Hidrokarbon', 'Gugus Fungsi', 'Reaksi Organik', 'Polimer']
    },
    'Sel dan Organel': {
        desc: 'Pelajari struktur dan fungsi sel, organel-organel sel, dan perbedaan sel hewan dan tumbuhan.',
        topics: ['Struktur Sel', 'Organel Sel', 'Membran Sel', 'Nukleus', 'Sitoplasma']
    },
    'Genetika': {
        desc: 'Pahami pewarisan sifat, DNA, RNA, kromosom, dan mutasi genetik.',
        topics: ['DNA dan RNA', 'Kromosom', 'Hukum Mendel', 'Mutasi', 'Bioteknologi']
    },
    'Ekologi': {
        desc: 'Pelajari interaksi organisme dengan lingkungan, ekosistem, dan konservasi lingkungan.',
        topics: ['Ekosistem', 'Rantai Makanan', 'Siklus Biogeokimia', 'Populasi', 'Konservasi']
    },
    'Sastra Indonesia': {
        desc: 'Eksplorasi karya sastra Indonesia, mulai dari sastra klasik hingga modern, termasuk puisi, prosa, dan drama.',
        topics: ['Sastra Klasik', 'Sastra Modern', 'Puisi', 'Prosa', 'Drama']
    },
    'Puisi dan Prosa': {
        desc: 'Pelajari struktur puisi, majas, dan teknik menulis prosa yang baik dan menarik.',
        topics: ['Struktur Puisi', 'Majas', 'Rima dan Irama', 'Prosa Fiksi', 'Prosa Non-Fiksi']
    },
    'Drama': {
        desc: 'Pahami unsur-unsur drama, dialog, konflik, dan teknik pementasan drama.',
        topics: ['Unsur Drama', 'Dialog', 'Konflik', 'Karakter', 'Pementasan']
    },
    'Eksposisi': {
        desc: 'Pelajari teknik menulis teks eksposisi yang jelas, sistematis, dan persuasif.',
        topics: ['Struktur Eksposisi', 'Tesis', 'Argumentasi', 'Penutup', 'Contoh Teks']
    },
    'Present Tense': {
        desc: 'Pelajari penggunaan present tense dalam berbagai bentuk: simple, continuous, perfect, dan perfect continuous.',
        topics: ['Simple Present', 'Present Continuous', 'Present Perfect', 'Present Perfect Continuous', 'Latihan']
    },
    'Past Tense': {
        desc: 'Pahami penggunaan past tense untuk menyatakan kejadian di masa lalu dengan berbagai bentuknya.',
        topics: ['Simple Past', 'Past Continuous', 'Past Perfect', 'Past Perfect Continuous', 'Latihan']
    },
    'Future Tense': {
        desc: 'Pelajari cara menyatakan kejadian di masa depan menggunakan future tense dalam berbagai bentuk.',
        topics: ['Simple Future', 'Future Continuous', 'Future Perfect', 'Going to', 'Latihan']
    },
    'Reading Comprehension': {
        desc: 'Tingkatkan kemampuan membaca dan memahami teks bahasa Inggris dengan teknik skimming dan scanning.',
        topics: ['Skimming', 'Scanning', 'Main Idea', 'Detail Information', 'Inference']
    },
    'Proklamasi Kemerdekaan': {
        desc: 'Pelajari sejarah proklamasi kemerdekaan Indonesia, tokoh-tokoh yang terlibat, dan maknanya bagi bangsa.',
        topics: ['Latar Belakang', 'BPUPKI dan PPKI', 'Peristiwa Rengasdengklok', 'Proklamasi', 'Makna Kemerdekaan']
    },
    'Sejarah Indonesia Kuno': {
        desc: 'Eksplorasi kerajaan-kerajaan kuno di Indonesia, mulai dari Kutai, Tarumanegara, hingga Majapahit.',
        topics: ['Kerajaan Hindu-Buddha', 'Kerajaan Islam', 'Kutai', 'Sriwijaya', 'Majapahit']
    },
    'Kolonialisme': {
        desc: 'Pahami masa penjajahan di Indonesia, mulai dari VOC, penjajahan Belanda, hingga penjajahan Jepang.',
        topics: ['VOC', 'Penjajahan Belanda', 'Penjajahan Jepang', 'Perlawanan Rakyat', 'Dampak Kolonialisme']
    },
    'Geografi Fisik': {
        desc: 'Pelajari bentuk muka bumi, iklim, cuaca, dan fenomena alam yang mempengaruhi kehidupan.',
        topics: ['Bentuk Muka Bumi', 'Iklim dan Cuaca', 'Hidrosfer', 'Litosfer', 'Atmosfer']
    },
    'Geografi Sosial': {
        desc: 'Pahami interaksi manusia dengan lingkungan, kependudukan, dan aktivitas ekonomi.',
        topics: ['Kependudukan', 'Migrasi', 'Aktivitas Ekonomi', 'Perkotaan', 'Pedesaan']
    },
    'Peta dan Atlas': {
        desc: 'Pelajari cara membaca peta, simbol-simbol peta, skala, dan penggunaan atlas.',
        topics: ['Jenis Peta', 'Simbol Peta', 'Skala', 'Legenda', 'Atlas']
    },
    'Ekonomi Mikro': {
        desc: 'Pelajari perilaku konsumen, produsen, pasar, dan mekanisme harga dalam ekonomi mikro.',
        topics: ['Permintaan dan Penawaran', 'Elastisitas', 'Konsumen', 'Produsen', 'Pasar']
    },
    'Ekonomi Makro': {
        desc: 'Pahami konsep ekonomi makro seperti inflasi, pengangguran, pertumbuhan ekonomi, dan kebijakan fiskal.',
        topics: ['PDB', 'Inflasi', 'Pengangguran', 'Kebijakan Fiskal', 'Kebijakan Moneter']
    },
    'Akuntansi Dasar': {
        desc: 'Pelajari dasar-dasar akuntansi, persamaan akuntansi, jurnal, buku besar, dan laporan keuangan.',
        topics: ['Persamaan Akuntansi', 'Jurnal', 'Buku Besar', 'Neraca Saldo', 'Laporan Keuangan']
    },
    'Interaksi Sosial': {
        desc: 'Pelajari bentuk-bentuk interaksi sosial, faktor yang mempengaruhi, dan dampaknya dalam masyarakat.',
        topics: ['Bentuk Interaksi', 'Faktor Pendorong', 'Komunikasi', 'Konflik', 'Kerjasama']
    },
    'Struktur Masyarakat': {
        desc: 'Pahami struktur sosial masyarakat, stratifikasi, dan mobilitas sosial.',
        topics: ['Stratifikasi Sosial', 'Mobilitas Sosial', 'Kelas Sosial', 'Status', 'Peran']
    },
    'Perubahan Sosial': {
        desc: 'Eksplorasi faktor-faktor perubahan sosial, modernisasi, dan globalisasi.',
        topics: ['Faktor Perubahan', 'Modernisasi', 'Globalisasi', 'Dampak Perubahan', 'Adaptasi']
    },
    'Pancasila': {
        desc: 'Pelajari nilai-nilai Pancasila sebagai dasar negara, implementasi dalam kehidupan, dan sejarahnya.',
        topics: ['Sejarah Pancasila', 'Nilai-nilai Pancasila', 'Implementasi', 'Butir-butir Pancasila', 'Aplikasi']
    },
    'UUD 1945': {
        desc: 'Pahami Undang-Undang Dasar 1945, amandemen, dan perannya sebagai konstitusi negara.',
        topics: ['Sejarah UUD 1945', 'Pembukaan', 'Batang Tubuh', 'Amandemen', 'Implementasi']
    },
    'NKRI': {
        desc: 'Pelajari Negara Kesatuan Republik Indonesia, sistem pemerintahan, dan otonomi daerah.',
        topics: ['Bentuk Negara', 'Sistem Pemerintahan', 'Otonomi Daerah', 'Wawasan Nusantara', 'Bela Negara']
    },
    'Seni Rupa': {
        desc: 'Eksplorasi berbagai teknik seni rupa, mulai dari menggambar, melukis, hingga seni patung.',
        topics: ['Unsur Seni Rupa', 'Teknik Menggambar', 'Teknik Melukis', 'Seni Patung', 'Kritik Seni']
    },
    'Musik': {
        desc: 'Pelajari elemen-elemen musik, notasi, alat musik tradisional dan modern, serta apresiasi musik.',
        topics: ['Elemen Musik', 'Notasi', 'Alat Musik Tradisional', 'Alat Musik Modern', 'Apresiasi']
    },
    'Tari Tradisional': {
        desc: 'Pahami tari tradisional Indonesia, gerakan dasar, makna, dan fungsi tari dalam budaya.',
        topics: ['Jenis Tari', 'Gerakan Dasar', 'Makna Tari', 'Fungsi Tari', 'Pementasan']
    }
};

// Load materi list based on subject
function loadMateriList(subject) {
    const materiList = document.getElementById('materiList');
    if (!materiList) return;
    
    const subjectInfo = subjectData[subject];
    if (!subjectInfo) return;
    
    materiList.innerHTML = '';
    
    subjectInfo.materi.forEach((materi, index) => {
        const materiItem = document.createElement('div');
        materiItem.className = `materi-item ${index === 0 ? 'active' : ''}`;
        materiItem.onclick = () => loadMateri(subject, materi.title);
        
        materiItem.innerHTML = `
            <div class="materi-item-icon">${materi.completed ? '✓' : '○'}</div>
            <div class="materi-item-content">
                <h4>${materi.title}</h4>
                <p>${materi.duration}</p>
            </div>
        `;
        
        materiList.appendChild(materiItem);
    });
    
    // Load first materi
    if (subjectInfo.materi.length > 0) {
        setTimeout(() => {
            loadMateri(subject, subjectInfo.materi[0].title);
        }, 100);
    }
}

// Update materi content
function updateMateriContent(subject, title) {
    let content = materiContent[title];
    if (!content) {
        content = {
            desc: 'Materi pembelajaran yang menarik dan informatif untuk meningkatkan pemahaman Anda.',
            topics: ['Pengenalan', 'Konsep Dasar', 'Aplikasi', 'Latihan', 'Evaluasi']
        };
    }
    
    // Update description
    const descElement = document.getElementById('materiDescription');
    if (descElement) {
        descElement.textContent = content.desc;
    }
    
    // Update topics
    const topicsElement = document.getElementById('materiTopics');
    if (topicsElement) {
        topicsElement.innerHTML = content.topics.map(topic => `<li>${topic}</li>`).join('');
    }
    
    // Update meta info
    const metaItems = document.querySelectorAll('.meta-item');
    if (metaItems.length > 0) {
        const subjectInfo = subjectData[subject];
        if (subjectInfo && metaItems[0]) {
            metaItems[0].textContent = `${subjectInfo.emoji} ${subjectInfo.name}`;
        }
    }
    
    // Update materi content text
    updateMateriContentText(title);
    
    // Update summary
    updateMateriSummary(title);
    
    // Update example
    updateMateriExample(title);
}

// Update materi content text
function updateMateriContentText(title) {
    const contentText = document.getElementById('materiContentText');
    if (!contentText) return;
    
    const contentTexts = {
        'Aljabar Dasar': `
            <h4>Pengenalan Aljabar</h4>
            <p>Aljabar adalah cabang matematika yang mempelajari struktur, relasi, dan kuantitas. Dalam aljabar, kita menggunakan simbol dan huruf untuk mewakili angka dan kuantitas dalam rumus dan persamaan.</p>
            
            <h4>Operasi Bilangan</h4>
            <p>Operasi dasar dalam aljabar meliputi penjumlahan, pengurangan, perkalian, dan pembagian. Setiap operasi memiliki sifat-sifat tertentu yang perlu dipahami.</p>
            
            <h4>Persamaan Linear</h4>
            <p>Persamaan linear adalah persamaan yang memiliki variabel dengan pangkat tertinggi 1. Bentuk umum persamaan linear adalah ax + b = 0, dimana a dan b adalah konstanta.</p>
        `,
        'Geometri': `
            <h4>Pengenalan Geometri</h4>
            <p>Geometri adalah cabang matematika yang mempelajari bentuk, ukuran, posisi relatif dari gambar, dan sifat ruang. Geometri membantu kita memahami dunia di sekitar kita.</p>
            
            <h4>Sudut dan Garis</h4>
            <p>Sudut dibentuk oleh dua garis yang bertemu pada satu titik. Ada berbagai jenis sudut seperti sudut lancip, siku-siku, tumpul, dan lurus.</p>
        `
    };
    
    contentText.innerHTML = contentTexts[title] || `
        <h4>Materi Pembelajaran</h4>
        <p>Materi pembelajaran lengkap akan tersedia di sini. Pelajari setiap topik dengan seksama untuk memahami konsep dengan baik.</p>
        <p>Pastikan untuk membaca setiap bagian dengan teliti dan mengerjakan latihan soal yang tersedia.</p>
    `;
}

// Update materi summary
function updateMateriSummary(title) {
    const summary = document.getElementById('materiSummary');
    if (!summary) return;
    
    const summaries = {
        'Aljabar Dasar': `
            <ul>
                <li>Aljabar menggunakan simbol untuk mewakili angka</li>
                <li>Operasi dasar: penjumlahan, pengurangan, perkalian, pembagian</li>
                <li>Persamaan linear memiliki bentuk ax + b = 0</li>
                <li>Sistem persamaan dapat diselesaikan dengan substitusi atau eliminasi</li>
            </ul>
        `,
        'Geometri': `
            <ul>
                <li>Geometri mempelajari bentuk dan ukuran</li>
                <li>Sudut dibentuk oleh dua garis yang bertemu</li>
                <li>Segitiga memiliki tiga sisi dan tiga sudut</li>
                <li>Lingkaran memiliki jari-jari dan diameter</li>
            </ul>
        `
    };
    
    summary.innerHTML = summaries[title] || `
        <ul>
            <li>Pahami konsep dasar dengan baik</li>
            <li>Latih dengan contoh soal</li>
            <li>Review materi secara berkala</li>
        </ul>
    `;
}

// Update materi example
function updateMateriExample(title) {
    const example = document.getElementById('materiExample');
    if (!example) return;
    
    const examples = {
        'Aljabar Dasar': `
            <div class="example-question">
                <strong>Contoh Soal:</strong>
                <p>Selesaikan persamaan: 2x + 5 = 13</p>
            </div>
            <div class="example-solution">
                <strong>Pembahasan:</strong>
                <p>2x + 5 = 13</p>
                <p>2x = 13 - 5</p>
                <p>2x = 8</p>
                <p>x = 4</p>
                <p>Jadi, nilai x adalah 4.</p>
            </div>
        `,
        'Geometri': `
            <div class="example-question">
                <strong>Contoh Soal:</strong>
                <p>Hitung luas segitiga dengan alas 10 cm dan tinggi 8 cm.</p>
            </div>
            <div class="example-solution">
                <strong>Pembahasan:</strong>
                <p>Luas segitiga = ½ × alas × tinggi</p>
                <p>Luas = ½ × 10 × 8</p>
                <p>Luas = 40 cm²</p>
            </div>
        `
    };
    
    example.innerHTML = examples[title] || `
        <div class="example-question">
            <strong>Contoh Soal:</strong>
            <p>Contoh soal akan muncul di sini.</p>
        </div>
        <div class="example-solution">
            <strong>Pembahasan:</strong>
            <p>Pembahasan lengkap akan tersedia di sini.</p>
        </div>
    `;
}

// Mark materi as complete
function markComplete() {
    const currentTitle = document.getElementById('currentMateriTitle');
    if (currentTitle) {
        alert(`Materi "${currentTitle.textContent}" telah ditandai sebagai selesai!`);
        
        // Update icon to checkmark
        const activeItem = document.querySelector('.materi-item.active');
        if (activeItem) {
            const icon = activeItem.querySelector('.materi-item-icon');
            if (icon) {
                icon.textContent = '✓';
            }
        }
    }
}

// Download materi
function downloadMateri() {
    const currentTitle = document.getElementById('currentMateriTitle');
    if (currentTitle) {
        alert(`Materi "${currentTitle.textContent}" sedang didownload...`);
    }
}

// Latihan Soal Data
const latihanData = {
    'matematika': [
        {
            question: 'Berapakah hasil dari 2x + 3 = 11?',
            options: ['x = 2', 'x = 4', 'x = 5', 'x = 6'],
            correct: 1
        },
        {
            question: 'Luas persegi dengan sisi 5 cm adalah...',
            options: ['20 cm²', '25 cm²', '30 cm²', '35 cm²'],
            correct: 1
        },
        {
            question: 'Hasil dari 3² + 4² adalah...',
            options: ['25', '24', '23', '22'],
            correct: 0
        },
        {
            question: 'Keliling lingkaran dengan jari-jari 7 cm adalah... (π = 22/7)',
            options: ['44 cm', '22 cm', '14 cm', '28 cm'],
            correct: 0
        },
        {
            question: 'Nilai dari √144 adalah...',
            options: ['10', '11', '12', '13'],
            correct: 2
        }
    ],
    'fisika': [
        {
            question: 'Hukum Newton pertama menyatakan tentang...',
            options: ['Aksi-reaksi', 'Inersia', 'Percepatan', 'Gravitasi'],
            correct: 1
        },
        {
            question: 'Rumus energi kinetik adalah...',
            options: ['E = mgh', 'E = ½mv²', 'E = mc²', 'E = Fd'],
            correct: 1
        }
    ]
};

let currentLatihan = {
    subject: '',
    questions: [],
    answers: [],
    currentIndex: 0
};

// Load latihan soal
function loadLatihan() {
    const subject = document.getElementById('subjectSelect').value;
    if (!subject) return;
    
    const questions = latihanData[subject] || latihanData['matematika'];
    currentLatihan = {
        subject: subject,
        questions: questions,
        answers: new Array(questions.length).fill(null),
        currentIndex: 0
    };
    
    document.getElementById('latihanContent').style.display = 'block';
    document.getElementById('resultContainer').style.display = 'none';
    showQuestion(0);
}

function showQuestion(index) {
    if (index < 0 || index >= currentLatihan.questions.length) return;
    
    currentLatihan.currentIndex = index;
    const question = currentLatihan.questions[index];
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = index + 1;
    document.getElementById('totalQuestions').textContent = currentLatihan.questions.length;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';
        if (currentLatihan.answers[index] === i) {
            optionDiv.classList.add('selected');
        }
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(i);
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('prevBtn').style.display = index === 0 ? 'none' : 'block';
    document.getElementById('nextBtn').style.display = index === currentLatihan.questions.length - 1 ? 'none' : 'block';
    document.getElementById('submitBtn').style.display = index === currentLatihan.questions.length - 1 ? 'block' : 'none';
}

function selectOption(optionIndex) {
    currentLatihan.answers[currentLatihan.currentIndex] = optionIndex;
    showQuestion(currentLatihan.currentIndex);
}

function prevQuestion() {
    if (currentLatihan.currentIndex > 0) {
        showQuestion(currentLatihan.currentIndex - 1);
    }
}

function nextQuestion() {
    if (currentLatihan.currentIndex < currentLatihan.questions.length - 1) {
        showQuestion(currentLatihan.currentIndex + 1);
    }
}

function submitLatihan() {
    let correct = 0;
    const resultDetails = document.getElementById('resultDetails');
    resultDetails.innerHTML = '';
    
    currentLatihan.questions.forEach((question, index) => {
        const isCorrect = currentLatihan.answers[index] === question.correct;
        if (isCorrect) correct++;
        
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <strong>Soal ${index + 1}:</strong> ${question.question}<br>
            <span style="color: ${isCorrect ? 'green' : 'red'};">
                ${isCorrect ? '✓ Benar' : '✗ Salah'} - 
                Jawaban benar: ${question.options[question.correct]}
            </span>
        `;
        resultDetails.appendChild(resultItem);
    });
    
    const score = Math.round((correct / currentLatihan.questions.length) * 100);
    document.getElementById('scoreValue').textContent = score;
    document.getElementById('correctAnswers').textContent = correct;
    document.getElementById('totalAnswers').textContent = currentLatihan.questions.length;
    
    document.getElementById('latihanContent').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';
}

function resetLatihan() {
    document.getElementById('latihanContent').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('subjectSelect').value = '';
}

// Quiz Data
const quizData = {
    'matematika': [
        { question: 'Hasil dari 5 × 8 adalah...', options: ['35', '40', '45', '50'], correct: 1 },
        { question: 'Nilai dari 2³ adalah...', options: ['6', '8', '10', '12'], correct: 1 },
        { question: 'Kelipatan persekutuan terkecil (KPK) dari 4 dan 6 adalah...', options: ['12', '18', '24', '30'], correct: 0 },
        { question: 'Faktor persekutuan terbesar (FPB) dari 12 dan 18 adalah...', options: ['4', '6', '8', '9'], correct: 1 },
        { question: 'Hasil dari 15% dari 200 adalah...', options: ['25', '30', '35', '40'], correct: 1 },
        { question: 'Luas persegi panjang dengan panjang 8 cm dan lebar 5 cm adalah...', options: ['35 cm²', '40 cm²', '45 cm²', '50 cm²'], correct: 1 },
        { question: 'Keliling persegi dengan sisi 6 cm adalah...', options: ['20 cm', '24 cm', '28 cm', '30 cm'], correct: 1 },
        { question: 'Hasil dari 144 ÷ 12 adalah...', options: ['10', '11', '12', '13'], correct: 2 },
        { question: 'Nilai dari √81 adalah...', options: ['7', '8', '9', '10'], correct: 2 },
        { question: 'Hasil dari 3/4 + 1/4 adalah...', options: ['1', '4/4', '1/2', '2/4'], correct: 0 }
    ],
    'fisika': [
        { question: 'Satuan SI untuk gaya adalah...', options: ['Newton', 'Joule', 'Watt', 'Pascal'], correct: 0 },
        { question: 'Hukum kekekalan energi menyatakan bahwa...', options: ['Energi tidak dapat diciptakan', 'Energi tidak dapat dimusnahkan', 'Energi dapat berubah bentuk', 'Semua benar'], correct: 3 }
    ]
};

let currentQuiz = {
    subject: '',
    questions: [],
    answers: [],
    currentIndex: 0,
    timeLeft: 600, // 10 minutes in seconds
    timerInterval: null
};

function startQuiz() {
    const subject = document.getElementById('quizSubjectSelect').value;
    if (!subject) {
        alert('Pilih mata pelajaran terlebih dahulu!');
        return;
    }
    
    const questions = quizData[subject] || quizData['matematika'];
    currentQuiz = {
        subject: subject,
        questions: questions,
        answers: new Array(questions.length).fill(null),
        currentIndex: 0,
        timeLeft: 600
    };
    
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    
    startTimer();
    showQuizQuestion(0);
}

function startTimer() {
    updateTimerDisplay();
    currentQuiz.timerInterval = setInterval(() => {
        currentQuiz.timeLeft--;
        updateTimerDisplay();
        
        if (currentQuiz.timeLeft <= 0) {
            clearInterval(currentQuiz.timerInterval);
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(currentQuiz.timeLeft / 60);
    const seconds = currentQuiz.timeLeft % 60;
    document.getElementById('timerDisplay').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (currentQuiz.timeLeft < 60) {
        document.getElementById('timerDisplay').style.color = '#f5576c';
    }
}

function showQuizQuestion(index) {
    if (index < 0 || index >= currentQuiz.questions.length) return;
    
    currentQuiz.currentIndex = index;
    const question = currentQuiz.questions[index];
    
    document.getElementById('quizQuestionText').textContent = question.question;
    document.getElementById('quizCurrent').textContent = index + 1;
    document.getElementById('quizTotal').textContent = currentQuiz.questions.length;
    
    const optionsContainer = document.getElementById('quizOptionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';
        if (currentQuiz.answers[index] === i) {
            optionDiv.classList.add('selected');
        }
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectQuizOption(i);
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('quizNextBtn').style.display = index === currentQuiz.questions.length - 1 ? 'none' : 'block';
    document.getElementById('quizSubmitBtn').style.display = index === currentQuiz.questions.length - 1 ? 'block' : 'none';
}

function selectQuizOption(optionIndex) {
    currentQuiz.answers[currentQuiz.currentIndex] = optionIndex;
    showQuizQuestion(currentQuiz.currentIndex);
}

function nextQuizQuestion() {
    if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) {
        showQuizQuestion(currentQuiz.currentIndex + 1);
    }
}

function submitQuiz() {
    if (currentQuiz.timerInterval) {
        clearInterval(currentQuiz.timerInterval);
    }
    
    let correct = 0;
    const resultDetails = document.getElementById('quizResultDetails');
    resultDetails.innerHTML = '';
    
    currentQuiz.questions.forEach((question, index) => {
        const isCorrect = currentQuiz.answers[index] === question.correct;
        if (isCorrect) correct++;
        
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <strong>Soal ${index + 1}:</strong> ${question.question}<br>
            <span style="color: ${isCorrect ? 'green' : 'red'};">
                ${isCorrect ? '✓ Benar' : '✗ Salah'}
            </span>
        `;
        resultDetails.appendChild(resultItem);
    });
    
    const score = Math.round((correct / currentQuiz.questions.length) * 100);
    document.getElementById('quizScoreValue').textContent = score;
    
    // Evaluation
    let evaluationTitle, evaluationText;
    if (score >= 80) {
        evaluationTitle = 'Sangat Baik! 🎉';
        evaluationText = 'Kamu telah menguasai materi dengan sangat baik. Pertahankan semangat belajarmu!';
    } else if (score >= 60) {
        evaluationTitle = 'Baik 👍';
        evaluationText = 'Kamu sudah memahami materi dengan baik. Tingkatkan lagi dengan lebih banyak latihan!';
    } else {
        evaluationTitle = 'Perlu Peningkatan 📚';
        evaluationText = 'Kamu perlu lebih banyak belajar dan latihan. Jangan menyerah, terus semangat!';
    }
    
    document.getElementById('evaluationTitle').textContent = evaluationTitle;
    document.getElementById('evaluationText').textContent = evaluationText;
    
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
}

function resetQuiz() {
    document.getElementById('quizStart').style.display = 'block';
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizSubjectSelect').value = '';
    if (currentQuiz.timerInterval) {
        clearInterval(currentQuiz.timerInterval);
    }
}

// Helper function to extract video ID from YouTube URL
function extractVideoId(url) {
    if (!url) return '';
    
    // Handle youtu.be format
    if (url.includes('youtu.be/')) {
        return url.split('youtu.be/')[1].split('?')[0];
    }
    
    // Handle watch?v= format
    if (url.includes('watch?v=')) {
        return url.split('watch?v=')[1].split('&')[0];
    }
    
    // If it's already just an ID
    return url;
}

// Helper function to create YouTube URL from video ID or URL
function getYouTubeUrl(videoIdOrUrl) {
    if (!videoIdOrUrl) return '';
    
    // If it's already a full URL, return it
    if (videoIdOrUrl.includes('youtube.com') || videoIdOrUrl.includes('youtu.be')) {
        return videoIdOrUrl;
    }
    
    // If it's just an ID, create watch?v= URL
    return `https://www.youtube.com/watch?v=${videoIdOrUrl}`;
}

// Video Data with YouTube IDs
const videoData = {
    'matematika': [
        { title: 'Aljabar Dasar', description: 'Pelajari dasar-dasar aljabar', duration: '30 menit', views: '1,234', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { title: 'Geometri', description: 'Eksplorasi bentuk dan ukuran', duration: '45 menit', views: '2,345', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { title: 'Kalkulus', description: 'Pahami limit, turunan, dan integral', duration: '60 menit', views: '3,456', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ],
    'fisika': [
        { title: 'Mekanika', description: 'Gerak benda dan gaya', duration: '50 menit', views: '1,567', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { title: 'Termodinamika', description: 'Panas, kerja, dan energi', duration: '40 menit', views: '1,890', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ],
    'kimia': [
        { title: 'Stoikiometri', description: 'Perhitungan kimia', duration: '35 menit', views: '1,123', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ],
    'biologi': [
        { title: 'Sel dan Organel', description: 'Struktur sel', duration: '30 menit', views: '987', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ],
    'bahasa-indonesia': [
        { title: 'Sastra Indonesia', description: 'Karya sastra', duration: '35 menit', views: '1,456', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ],
    'bahasa-inggris': [
        { title: 'Present Tense', description: 'Grammar dasar', duration: '25 menit', views: '2,345', videoId: 'dQw4w9WgXcQ', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
    ]
};

function loadVideos() {
    const subject = document.getElementById('videoSubjectSelect').value;
    if (!subject) {
        document.getElementById('videoListContainer').innerHTML = '';
        return;
    }
    
    // Load from localStorage first (admin data), then fallback to default
    let videos = [];
    const adminVideos = JSON.parse(localStorage.getItem('adminVideo') || '[]');
    const subjectVideos = adminVideos.filter(v => v.subject === subject);
    
    if (subjectVideos.length > 0) {
        videos = subjectVideos;
    } else {
        videos = videoData[subject] || videoData['matematika'];
    }
    
    const container = document.getElementById('videoListContainer');
    container.innerHTML = '';
    
    videos.forEach((video, index) => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-item-card';
        
        // Get YouTube URL - support both videoId and videoUrl
        let videoUrl = '';
        if (video.videoUrl) {
            videoUrl = video.videoUrl;
        } else if (video.videoId) {
            videoUrl = getYouTubeUrl(video.videoId);
        } else {
            videoUrl = '#';
        }
        
        // Escape quotes for onclick
        const safeTitle = video.title.replace(/'/g, "\\'");
        const safeDesc = video.description.replace(/'/g, "\\'");
        const safeUrl = videoUrl.replace(/'/g, "\\'");
        
        videoCard.innerHTML = `
            <div class="video-thumbnail" onclick="playVideo('${safeUrl}', '${safeTitle}', '${safeDesc}')">
                ▶️
            </div>
            <div class="video-item-info">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
                <div class="video-item-meta">
                    <span>⏱️ ${video.duration || '30 menit'}</span>
                    <span>👁️ ${video.views || '0'} views</span>
                </div>
            </div>
        `;
        container.appendChild(videoCard);
    });
}

function playVideo(videoUrl, title, description) {
    // Open YouTube video in new tab with specific link
    // Support both watch?v= and youtu.be format
    const url = getYouTubeUrl(videoUrl);
    window.open(url, '_blank');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const videoModal = document.getElementById('videoPlayerModal');
    const tugasModal = document.getElementById('tugasModal');
    
    if (event.target === videoModal) {
        closeVideoModal();
    }
    if (event.target === tugasModal) {
        closeTugasModal();
    }
}

// Absensi Functions
function initAbsensi() {
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('absensiDate').value = today;
    
    // Load absensi form handler
    const form = document.getElementById('absensiForm');
    if (form) {
        form.addEventListener('submit', handleAbsensiSubmit);
    }
    
    loadAbsensiHistory();
}

function handleAbsensiSubmit(e) {
    e.preventDefault();
    
    const absensiData = {
        id: Date.now(),
        date: document.getElementById('absensiDate').value,
        subject: document.getElementById('absensiSubject').value,
        status: document.getElementById('absensiStatus').value,
        note: document.getElementById('absensiNote').value,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    let absensiList = JSON.parse(localStorage.getItem('absensiList') || '[]');
    absensiList.push(absensiData);
    localStorage.setItem('absensiList', JSON.stringify(absensiList));
    
    showMessage('Absensi berhasil disimpan!', 'success');
    
    // Reset form
    document.getElementById('absensiForm').reset();
    document.getElementById('absensiDate').value = new Date().toISOString().split('T')[0];
    
    loadAbsensiHistory();
}

function loadAbsensiHistory() {
    const absensiList = JSON.parse(localStorage.getItem('absensiList') || '[]');
    const filterSubject = document.getElementById('filterSubject')?.value || '';
    
    let filtered = absensiList;
    if (filterSubject) {
        filtered = absensiList.filter(a => a.subject === filterSubject);
    }
    
    // Calculate stats
    const stats = {
        hadir: 0,
        izin: 0,
        sakit: 0,
        alpha: 0
    };
    
    filtered.forEach(a => {
        stats[a.status] = (stats[a.status] || 0) + 1;
    });
    
    document.getElementById('totalHadir').textContent = stats.hadir;
    document.getElementById('totalIzin').textContent = stats.izin;
    document.getElementById('totalSakit').textContent = stats.sakit;
    document.getElementById('totalAlpha').textContent = stats.alpha;
    
    // Display list
    const listContainer = document.getElementById('absensiList');
    if (!listContainer) return;
    
    listContainer.innerHTML = '';
    
    if (filtered.length === 0) {
        listContainer.innerHTML = '<p style="text-align: center; color: var(--text-light);">Belum ada data absensi</p>';
        return;
    }
    
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    filtered.forEach(absensi => {
        const item = document.createElement('div');
        item.className = 'absensi-item';
        
        const subjectNames = {
            'matematika': 'Matematika',
            'fisika': 'Fisika',
            'kimia': 'Kimia',
            'biologi': 'Biologi',
            'bahasa-indonesia': 'Bahasa Indonesia',
            'bahasa-inggris': 'Bahasa Inggris'
        };
        
        item.innerHTML = `
            <div class="absensi-item-info">
                <h4>${subjectNames[absensi.subject] || absensi.subject}</h4>
                <p>${new Date(absensi.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                ${absensi.note ? `<p style="font-size: 0.85em; margin-top: 5px;">${absensi.note}</p>` : ''}
            </div>
            <div class="absensi-item-status status-${absensi.status}">
                ${absensi.status.charAt(0).toUpperCase() + absensi.status.slice(1)}
            </div>
        `;
        listContainer.appendChild(item);
    });
}

function filterAbsensi() {
    loadAbsensiHistory();
}

// Tugas Functions
const tugasData = {
    'matematika': [
        { id: 1, title: 'Tugas Aljabar', description: 'Kerjakan soal aljabar halaman 45-50', deadline: '2025-01-20', status: 'belum-dikumpulkan' },
        { id: 2, title: 'Tugas Geometri', description: 'Buat 5 soal geometri beserta pembahasan', deadline: '2025-01-18', status: 'sudah-dikumpulkan' }
    ],
    'fisika': [
        { id: 3, title: 'Tugas Mekanika', description: 'Analisis gerak benda pada bidang miring', deadline: '2025-01-22', status: 'belum-dikumpulkan' }
    ],
    'kimia': [
        { id: 4, title: 'Tugas Stoikiometri', description: 'Hitung mol dari 10 gram NaCl', deadline: '2025-01-19', status: 'terlambat' }
    ]
};

function loadTugas() {
    const filterSubject = document.getElementById('filterTugasSubject')?.value || '';
    const filterStatus = document.getElementById('filterTugasStatus')?.value || '';
    
    let allTugas = [];
    Object.keys(tugasData).forEach(subject => {
        if (!filterSubject || subject === filterSubject) {
            tugasData[subject].forEach(tugas => {
                allTugas.push({ ...tugas, subject });
            });
        }
    });
    
    if (filterStatus) {
        allTugas = allTugas.filter(t => t.status === filterStatus);
    }
    
    const container = document.getElementById('tugasList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (allTugas.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); grid-column: 1/-1;">Tidak ada tugas</p>';
        return;
    }
    
    allTugas.forEach(tugas => {
        const card = document.createElement('div');
        card.className = 'tugas-card';
        card.onclick = () => openTugasModal(tugas);
        
        const subjectNames = {
            'matematika': 'Matematika',
            'fisika': 'Fisika',
            'kimia': 'Kimia',
            'biologi': 'Biologi',
            'bahasa-indonesia': 'Bahasa Indonesia',
            'bahasa-inggris': 'Bahasa Inggris'
        };
        
        const deadline = new Date(tugas.deadline);
        const isOverdue = deadline < new Date() && tugas.status === 'belum-dikumpulkan';
        
        card.innerHTML = `
            <div class="tugas-card-header">
                <h3>${tugas.title}</h3>
                <p>${subjectNames[tugas.subject] || tugas.subject}</p>
            </div>
            <div class="tugas-card-body">
                <p>${tugas.description}</p>
                <div class="tugas-card-meta">
                    <span>📅 Deadline: ${deadline.toLocaleDateString('id-ID')}</span>
                    <span class="tugas-card-status status-${tugas.status}">${tugas.status === 'belum-dikumpulkan' ? 'Belum Dikumpulkan' : tugas.status === 'sudah-dikumpulkan' ? 'Sudah Dikumpulkan' : 'Terlambat'}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function openTugasModal(tugas) {
    const modal = document.getElementById('tugasModal');
    const title = document.getElementById('modalTugasTitle');
    const content = document.getElementById('modalTugasContent');
    const actions = document.getElementById('modalTugasActions');
    
    const subjectNames = {
        'matematika': 'Matematika',
        'fisika': 'Fisika',
        'kimia': 'Kimia',
        'biologi': 'Biologi',
        'bahasa-indonesia': 'Bahasa Indonesia',
        'bahasa-inggris': 'Bahasa Inggris'
    };
    
    title.textContent = tugas.title;
    content.innerHTML = `
        <p><strong>Mata Pelajaran:</strong> ${subjectNames[tugas.subject] || tugas.subject}</p>
        <p><strong>Deskripsi:</strong> ${tugas.description}</p>
        <p><strong>Deadline:</strong> ${new Date(tugas.deadline).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p><strong>Status:</strong> ${tugas.status === 'belum-dikumpulkan' ? 'Belum Dikumpulkan' : tugas.status === 'sudah-dikumpulkan' ? 'Sudah Dikumpulkan' : 'Terlambat'}</p>
        
        ${tugas.status === 'belum-dikumpulkan' ? `
            <div class="file-upload-area" onclick="document.getElementById('tugasFileInput').click()">
                <p>📎 Klik untuk upload file tugas</p>
                <input type="file" id="tugasFileInput" onchange="handleFileUpload(${tugas.id})">
            </div>
        ` : ''}
    `;
    
    if (tugas.status === 'belum-dikumpulkan') {
        actions.innerHTML = '<button class="btn btn-primary" onclick="submitTugas(' + tugas.id + ')">Kumpulkan Tugas</button>';
    } else {
        actions.innerHTML = '<button class="btn btn-secondary" onclick="closeTugasModal()">Tutup</button>';
    }
    
    modal.style.display = 'flex';
}

function closeTugasModal() {
    document.getElementById('tugasModal').style.display = 'none';
}

function handleFileUpload(tugasId) {
    const fileInput = document.getElementById('tugasFileInput');
    if (fileInput.files.length > 0) {
        const fileName = fileInput.files[0].name;
        showMessage(`File "${fileName}" siap diupload`, 'success');
    }
}

function submitTugas(tugasId) {
    const fileInput = document.getElementById('tugasFileInput');
    if (!fileInput.files.length) {
        showMessage('Pilih file terlebih dahulu!', 'error');
        return;
    }
    
    // Update tugas status
    Object.keys(tugasData).forEach(subject => {
        const tugas = tugasData[subject].find(t => t.id === tugasId);
        if (tugas) {
            const deadline = new Date(tugas.deadline);
            tugas.status = deadline < new Date() ? 'terlambat' : 'sudah-dikumpulkan';
        }
    });
    
    showMessage('Tugas berhasil dikumpulkan!', 'success');
    closeTugasModal();
    loadTugas();
}

function filterTugas() {
    loadTugas();
}

// Nilai Functions
function loadNilai() {
    // Calculate summary
    let totalNilai = 0;
    let countNilai = 0;
    let totalTugas = 0;
    let totalQuiz = 0;
    let nilaiTertinggi = 0;
    
    // Get nilai from localStorage
    const nilaiList = JSON.parse(localStorage.getItem('nilaiList') || '[]');
    
    nilaiList.forEach(nilai => {
        if (nilai.nilai) {
            totalNilai += nilai.nilai;
            countNilai++;
            if (nilai.nilai > nilaiTertinggi) {
                nilaiTertinggi = nilai.nilai;
            }
        }
        if (nilai.type === 'tugas') totalTugas++;
        if (nilai.type === 'quiz') totalQuiz++;
    });
    
    const rataRata = countNilai > 0 ? Math.round(totalNilai / countNilai) : 0;
    
    document.getElementById('rataRataNilai').textContent = rataRata;
    document.getElementById('totalTugasNilai').textContent = totalTugas;
    document.getElementById('totalQuizNilai').textContent = totalQuiz;
    document.getElementById('nilaiTertinggi').textContent = nilaiTertinggi;
    
    // Load nilai list
    const filterSubject = document.getElementById('filterNilaiSubject')?.value || '';
    let filtered = nilaiList;
    
    if (filterSubject) {
        filtered = nilaiList.filter(n => n.subject === filterSubject);
    }
    
    // Add dummy data if empty
    if (filtered.length === 0) {
        filtered = [
            { id: 1, subject: 'matematika', type: 'tugas', title: 'Tugas Aljabar', nilai: 85, date: '2025-01-15' },
            { id: 2, subject: 'matematika', type: 'quiz', title: 'Quiz Geometri', nilai: 90, date: '2025-01-16' },
            { id: 3, subject: 'fisika', type: 'tugas', title: 'Tugas Mekanika', nilai: 78, date: '2025-01-17' },
            { id: 4, subject: 'fisika', type: 'quiz', title: 'Quiz Termodinamika', nilai: 88, date: '2025-01-18' }
        ];
    }
    
    const container = document.getElementById('nilaiList');
    if (!container) return;
    
    container.innerHTML = '';
    
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    filtered.forEach(nilai => {
        const item = document.createElement('div');
        item.className = 'nilai-item';
        
        const subjectNames = {
            'matematika': 'Matematika',
            'fisika': 'Fisika',
            'kimia': 'Kimia',
            'biologi': 'Biologi',
            'bahasa-indonesia': 'Bahasa Indonesia',
            'bahasa-inggris': 'Bahasa Inggris'
        };
        
        item.innerHTML = `
            <div class="nilai-item-header">
                <h4>${nilai.title}</h4>
                <div class="nilai-item-value">${nilai.nilai || '-'}</div>
            </div>
            <div class="nilai-item-details">
                <div class="nilai-detail-item">
                    <div class="nilai-detail-label">Mata Pelajaran</div>
                    <div class="nilai-detail-value">${subjectNames[nilai.subject] || nilai.subject}</div>
                </div>
                <div class="nilai-detail-item">
                    <div class="nilai-detail-label">Jenis</div>
                    <div class="nilai-detail-value">${nilai.type === 'tugas' ? 'Tugas' : 'Quiz'}</div>
                </div>
                <div class="nilai-detail-item">
                    <div class="nilai-detail-label">Tanggal</div>
                    <div class="nilai-detail-value">${new Date(nilai.date).toLocaleDateString('id-ID')}</div>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function filterNilai() {
    loadNilai();
}

// Initialize pages
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'materi.html') {
        const selectedSubject = localStorage.getItem('selectedSubject') || 'matematika';
        loadMateriList(selectedSubject);
    }
    
    if (currentPage === 'absensi.html') {
        initAbsensi();
    }
    
    if (currentPage === 'tugas.html') {
        loadTugas();
    }
    
    if (currentPage === 'nilai.html') {
        loadNilai();
    }
    
    // Update user info for all pages
    loadUserInfo();
});

// Admin Functions
function handleAdminLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    // Default admin credentials (in real app, this should be hashed and stored securely)
    const adminCredentials = {
        username: 'admin',
        password: 'admin123'
    };
    
    if (username === adminCredentials.username && password === adminCredentials.password) {
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminUser', JSON.stringify({ username: username, loginTime: new Date().toISOString() }));
        
        // Determine correct path based on current location
        const currentPath = window.location.pathname;
        if (currentPath.includes('/admin/')) {
            window.location.href = 'index.html';
        } else {
            window.location.href = 'admin/index.html';
        }
    } else {
        showMessage('Username atau password admin salah!', 'error');
    }
}

function adminLogout() {
    if (confirm('Apakah Anda yakin ingin keluar dari admin panel?')) {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminUser');
        
        // Determine correct path based on current location
        const currentPath = window.location.pathname;
        if (currentPath.includes('/admin/')) {
            window.location.href = 'login.html';
        } else {
            window.location.href = 'admin/login.html';
        }
    }
}

function checkAdminAuth() {
    const adminLoggedIn = localStorage.getItem('adminLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();
    const fullPath = window.location.pathname;
    
    // Check if in admin folder
    if (fullPath.includes('/admin/')) {
        if (currentPage === 'index.html' && !adminLoggedIn) {
            window.location.href = 'login.html';
        }
        
        if (currentPage === 'login.html' && adminLoggedIn) {
            window.location.href = 'index.html';
        }
    } else {
        // Legacy paths (for backward compatibility)
        if (currentPage === 'admin.html' && !adminLoggedIn) {
            window.location.href = 'admin/login.html';
        }
        
        if (currentPage === 'admin-login.html' && adminLoggedIn) {
            window.location.href = 'admin/index.html';
        }
    }
}

function initAdminPanel() {
    checkAdminAuth();
    loadAdminStats();
    showAdminSection('materi'); // Default show materi section
}

function showAdminSection(section) {
    // Hide all sections
    const sections = ['materi', 'soal', 'quiz', 'video', 'tugas', 'absensi', 'nilai'];
    sections.forEach(s => {
        const el = document.getElementById(`admin${s.charAt(0).toUpperCase() + s.slice(1)}`);
        if (el) el.style.display = 'none';
    });
    
    // Show selected section
    const selectedEl = document.getElementById(`admin${section.charAt(0).toUpperCase() + section.slice(1)}`);
    if (selectedEl) {
        selectedEl.style.display = 'block';
        loadAdminSection(section);
    }
}

function loadAdminStats() {
    // Load stats from localStorage
    const materiList = JSON.parse(localStorage.getItem('adminMateri') || '[]');
    const soalList = JSON.parse(localStorage.getItem('adminSoal') || '[]');
    const quizList = JSON.parse(localStorage.getItem('adminQuiz') || '[]');
    const videoList = JSON.parse(localStorage.getItem('adminVideo') || '[]');
    
    document.getElementById('statMateri').textContent = materiList.length;
    document.getElementById('statSoal').textContent = soalList.length;
    document.getElementById('statQuiz').textContent = quizList.length;
    document.getElementById('statVideo').textContent = videoList.length;
}

function loadAdminSection(section) {
    switch(section) {
        case 'materi':
            loadAdminMateri();
            break;
        case 'soal':
            loadAdminSoal();
            break;
        case 'quiz':
            loadAdminQuiz();
            break;
        case 'video':
            loadAdminVideo();
            break;
        case 'tugas':
            loadAdminTugas();
            break;
        case 'absensi':
            loadAdminAbsensi();
            break;
        case 'nilai':
            loadAdminNilai();
            break;
    }
}

// Materi CRUD
function loadAdminMateri() {
    let materiList = JSON.parse(localStorage.getItem('adminMateri') || '[]');
    const container = document.getElementById('materiListAdmin');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (materiList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light);">Belum ada materi</p>';
        return;
    }
    
    materiList.forEach((materi, index) => {
        const item = createAdminListItem('materi', materi, index);
        container.appendChild(item);
    });
}

function openMateriModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    if (action === 'add') {
        content.innerHTML = `
            <h2>Tambah Materi</h2>
            <form id="materiForm" onsubmit="saveMateri(event, null)">
                <div class="form-group">
                    <label>Judul Materi</label>
                    <input type="text" id="materiTitle" required>
                </div>
                <div class="form-group">
                    <label>Mata Pelajaran</label>
                    <select id="materiSubject" required>
                        <option value="matematika">Matematika</option>
                        <option value="fisika">Fisika</option>
                        <option value="kimia">Kimia</option>
                        <option value="biologi">Biologi</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Deskripsi</label>
                    <textarea id="materiDesc" rows="4" required></textarea>
                </div>
                <div class="form-group">
                    <label>Durasi (menit)</label>
                    <input type="number" id="materiDuration" required>
                </div>
                <button type="submit" class="btn btn-primary">Simpan</button>
            </form>
        `;
    } else {
        const materiList = JSON.parse(localStorage.getItem('adminMateri') || '[]');
        const materi = materiList[index];
        content.innerHTML = `
            <h2>Edit Materi</h2>
            <form id="materiForm" onsubmit="saveMateri(event, ${index})">
                <div class="form-group">
                    <label>Judul Materi</label>
                    <input type="text" id="materiTitle" value="${materi.title}" required>
                </div>
                <div class="form-group">
                    <label>Mata Pelajaran</label>
                    <select id="materiSubject" required>
                        <option value="matematika" ${materi.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                        <option value="fisika" ${materi.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                        <option value="kimia" ${materi.subject === 'kimia' ? 'selected' : ''}>Kimia</option>
                        <option value="biologi" ${materi.subject === 'biologi' ? 'selected' : ''}>Biologi</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Deskripsi</label>
                    <textarea id="materiDesc" rows="4" required>${materi.description}</textarea>
                </div>
                <div class="form-group">
                    <label>Durasi (menit)</label>
                    <input type="number" id="materiDuration" value="${materi.duration}" required>
                </div>
                <button type="submit" class="btn btn-primary">Update</button>
            </form>
        `;
    }
    modal.style.display = 'flex';
}

function saveMateri(e, index) {
    e.preventDefault();
    const materiList = JSON.parse(localStorage.getItem('adminMateri') || '[]');
    
    const materi = {
        id: index !== null ? materiList[index].id : Date.now(),
        title: document.getElementById('materiTitle').value,
        subject: document.getElementById('materiSubject').value,
        description: document.getElementById('materiDesc').value,
        duration: document.getElementById('materiDuration').value,
        createdAt: index !== null ? materiList[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null) {
        materiList[index] = materi;
    } else {
        materiList.push(materi);
    }
    
    localStorage.setItem('adminMateri', JSON.stringify(materiList));
    closeAdminModal();
    loadAdminMateri();
    loadAdminStats();
    showMessage(index !== null ? 'Materi berhasil diupdate!' : 'Materi berhasil ditambahkan!', 'success');
}

function deleteMateri(index) {
    if (confirm('Apakah Anda yakin ingin menghapus materi ini?')) {
        const materiList = JSON.parse(localStorage.getItem('adminMateri') || '[]');
        materiList.splice(index, 1);
        localStorage.setItem('adminMateri', JSON.stringify(materiList));
        loadAdminMateri();
        loadAdminStats();
        showMessage('Materi berhasil dihapus!', 'success');
    }
}

// Generic function to create admin list item
function createAdminListItem(type, item, index) {
    const div = document.createElement('div');
    div.className = 'admin-list-item';
    div.innerHTML = `
        <div class="admin-item-content">
            <h4>${item.title || item.question || item.name || 'Item'}</h4>
            <p>${item.description || item.subject || ''}</p>
        </div>
        <div class="admin-item-actions">
            <button class="btn btn-secondary btn-small" onclick="open${type.charAt(0).toUpperCase() + type.slice(1)}Modal('edit', ${index})">Edit</button>
            <button class="btn btn-danger btn-small" onclick="delete${type.charAt(0).toUpperCase() + type.slice(1)}(${index})">Hapus</button>
        </div>
    `;
    return div;
}

function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
}

// Soal CRUD (similar pattern)
function loadAdminSoal() {
    let soalList = JSON.parse(localStorage.getItem('adminSoal') || '[]');
    const container = document.getElementById('soalListAdmin');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (soalList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light);">Belum ada soal</p>';
        return;
    }
    
    soalList.forEach((soal, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${soal.question}</h4>
                <p>Mata Pelajaran: ${soal.subject} | Jawaban: ${soal.options[soal.correct]}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="openSoalModal('edit', ${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteSoal(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function openSoalModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    if (action === 'add') {
        content.innerHTML = `
            <h2>Tambah Soal</h2>
            <form id="soalForm" onsubmit="saveSoal(event, null)">
                <div class="form-group">
                    <label>Pertanyaan</label>
                    <textarea id="soalQuestion" rows="3" required></textarea>
                </div>
                <div class="form-group">
                    <label>Mata Pelajaran</label>
                    <select id="soalSubject" required>
                        <option value="matematika">Matematika</option>
                        <option value="fisika">Fisika</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Opsi A</label>
                    <input type="text" id="soalOptionA" required>
                </div>
                <div class="form-group">
                    <label>Opsi B</label>
                    <input type="text" id="soalOptionB" required>
                </div>
                <div class="form-group">
                    <label>Opsi C</label>
                    <input type="text" id="soalOptionC" required>
                </div>
                <div class="form-group">
                    <label>Opsi D</label>
                    <input type="text" id="soalOptionD" required>
                </div>
                <div class="form-group">
                    <label>Jawaban Benar</label>
                    <select id="soalCorrect" required>
                        <option value="0">A</option>
                        <option value="1">B</option>
                        <option value="2">C</option>
                        <option value="3">D</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Simpan</button>
            </form>
        `;
    } else {
        const soalList = JSON.parse(localStorage.getItem('adminSoal') || '[]');
        const soal = soalList[index];
        content.innerHTML = `
            <h2>Edit Soal</h2>
            <form id="soalForm" onsubmit="saveSoal(event, ${index})">
                <div class="form-group">
                    <label>Pertanyaan</label>
                    <textarea id="soalQuestion" rows="3" required>${soal.question}</textarea>
                </div>
                <div class="form-group">
                    <label>Mata Pelajaran</label>
                    <select id="soalSubject" required>
                        <option value="matematika" ${soal.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                        <option value="fisika" ${soal.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Opsi A</label>
                    <input type="text" id="soalOptionA" value="${soal.options[0]}" required>
                </div>
                <div class="form-group">
                    <label>Opsi B</label>
                    <input type="text" id="soalOptionB" value="${soal.options[1]}" required>
                </div>
                <div class="form-group">
                    <label>Opsi C</label>
                    <input type="text" id="soalOptionC" value="${soal.options[2]}" required>
                </div>
                <div class="form-group">
                    <label>Opsi D</label>
                    <input type="text" id="soalOptionD" value="${soal.options[3]}" required>
                </div>
                <div class="form-group">
                    <label>Jawaban Benar</label>
                    <select id="soalCorrect" required>
                        <option value="0" ${soal.correct === 0 ? 'selected' : ''}>A</option>
                        <option value="1" ${soal.correct === 1 ? 'selected' : ''}>B</option>
                        <option value="2" ${soal.correct === 2 ? 'selected' : ''}>C</option>
                        <option value="3" ${soal.correct === 3 ? 'selected' : ''}>D</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Update</button>
            </form>
        `;
    }
    modal.style.display = 'flex';
}

function saveSoal(e, index) {
    e.preventDefault();
    const soalList = JSON.parse(localStorage.getItem('adminSoal') || '[]');
    
    const soal = {
        id: index !== null ? soalList[index].id : Date.now(),
        question: document.getElementById('soalQuestion').value,
        subject: document.getElementById('soalSubject').value,
        options: [
            document.getElementById('soalOptionA').value,
            document.getElementById('soalOptionB').value,
            document.getElementById('soalOptionC').value,
            document.getElementById('soalOptionD').value
        ],
        correct: parseInt(document.getElementById('soalCorrect').value),
        createdAt: index !== null ? soalList[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null) {
        soalList[index] = soal;
    } else {
        soalList.push(soal);
    }
    
    localStorage.setItem('adminSoal', JSON.stringify(soalList));
    closeAdminModal();
    loadAdminSoal();
    loadAdminStats();
    showMessage(index !== null ? 'Soal berhasil diupdate!' : 'Soal berhasil ditambahkan!', 'success');
}

function deleteSoal(index) {
    if (confirm('Apakah Anda yakin ingin menghapus soal ini?')) {
        const soalList = JSON.parse(localStorage.getItem('adminSoal') || '[]');
        soalList.splice(index, 1);
        localStorage.setItem('adminSoal', JSON.stringify(soalList));
        loadAdminSoal();
        loadAdminStats();
        showMessage('Soal berhasil dihapus!', 'success');
    }
}

// Quiz, Video, Tugas, Absensi, Nilai CRUD (similar pattern - simplified for space)
function loadAdminQuiz() {
    let quizList = JSON.parse(localStorage.getItem('adminQuiz') || '[]');
    const container = document.getElementById('quizListAdmin');
    if (!container) return;
    container.innerHTML = quizList.length === 0 ? '<p style="text-align: center; color: var(--text-light);">Belum ada quiz</p>' : '';
    quizList.forEach((quiz, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${quiz.title || 'Quiz'}</h4>
                <p>Mata Pelajaran: ${quiz.subject} | ${quiz.questions?.length || 0} soal</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="openQuizModal('edit', ${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteQuiz(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function openQuizModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    let existingQuiz = null;
    if (index !== null) {
        const quizList = JSON.parse(localStorage.getItem('adminQuiz') || '[]');
        existingQuiz = quizList[index];
    }
    
    content.innerHTML = `
        <h2>${action === 'add' ? 'Tambah' : 'Edit'} Quiz</h2>
        <form onsubmit="saveQuiz(event, ${index !== null ? index : 'null'})">
            <div class="form-group">
                <label>Judul Quiz</label>
                <input type="text" id="quizTitle" value="${existingQuiz ? existingQuiz.title : ''}" required>
            </div>
            <div class="form-group">
                <label>Mata Pelajaran</label>
                <select id="quizSubject" required>
                    <option value="matematika" ${existingQuiz && existingQuiz.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                    <option value="fisika" ${existingQuiz && existingQuiz.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                    <option value="kimia" ${existingQuiz && existingQuiz.subject === 'kimia' ? 'selected' : ''}>Kimia</option>
                    <option value="biologi" ${existingQuiz && existingQuiz.subject === 'biologi' ? 'selected' : ''}>Biologi</option>
                    <option value="bahasa-indonesia" ${existingQuiz && existingQuiz.subject === 'bahasa-indonesia' ? 'selected' : ''}>Bahasa Indonesia</option>
                    <option value="bahasa-inggris" ${existingQuiz && existingQuiz.subject === 'bahasa-inggris' ? 'selected' : ''}>Bahasa Inggris</option>
                </select>
            </div>
            <div class="form-group">
                <label>Deskripsi</label>
                <textarea id="quizDesc" rows="3" required>${existingQuiz ? existingQuiz.description : ''}</textarea>
            </div>
            <div class="form-group">
                <label>Waktu (detik)</label>
                <input type="number" id="quizTime" value="${existingQuiz ? existingQuiz.time : '600'}" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    modal.style.display = 'flex';
}

function saveQuiz(e, index) {
    e.preventDefault();
    const quizList = JSON.parse(localStorage.getItem('adminQuiz') || '[]');
    
    const quiz = {
        id: index !== null ? quizList[index].id : Date.now(),
        title: document.getElementById('quizTitle').value,
        subject: document.getElementById('quizSubject').value,
        description: document.getElementById('quizDesc').value,
        time: parseInt(document.getElementById('quizTime').value),
        questions: index !== null ? (quizList[index].questions || []) : [],
        createdAt: index !== null ? quizList[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null) {
        quizList[index] = quiz;
    } else {
        quizList.push(quiz);
    }
    
    localStorage.setItem('adminQuiz', JSON.stringify(quizList));
    closeAdminModal();
    loadAdminQuiz();
    loadAdminStats();
    showMessage('Quiz berhasil disimpan!', 'success');
}

function deleteQuiz(index) {
    if (confirm('Hapus quiz ini?')) {
        const quizList = JSON.parse(localStorage.getItem('adminQuiz') || '[]');
        quizList.splice(index, 1);
        localStorage.setItem('adminQuiz', JSON.stringify(quizList));
        loadAdminQuiz();
        loadAdminStats();
        showMessage('Quiz berhasil dihapus!', 'success');
    }
}

function loadAdminVideo() {
    let videoList = JSON.parse(localStorage.getItem('adminVideo') || '[]');
    const container = document.getElementById('videoListAdmin');
    if (!container) return;
    container.innerHTML = videoList.length === 0 ? '<p style="text-align: center; color: var(--text-light);">Belum ada video</p>' : '';
    videoList.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${video.title}</h4>
                <p>${video.subject} | ${video.duration}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="openVideoModal('edit', ${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteVideo(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function openVideoModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    let existingVideo = null;
    if (index !== null) {
        const videoList = JSON.parse(localStorage.getItem('adminVideo') || '[]');
        existingVideo = videoList[index];
    }
    
    content.innerHTML = `
        <h2>${action === 'add' ? 'Tambah' : 'Edit'} Video</h2>
        <form onsubmit="saveVideo(event, ${index !== null ? index : 'null'})">
            <div class="form-group">
                <label>Judul Video</label>
                <input type="text" id="videoTitle" value="${existingVideo ? existingVideo.title : ''}" required>
            </div>
            <div class="form-group">
                <label>Mata Pelajaran</label>
                <select id="videoSubject" required>
                    <option value="matematika" ${existingVideo && existingVideo.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                    <option value="fisika" ${existingVideo && existingVideo.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                    <option value="kimia" ${existingVideo && existingVideo.subject === 'kimia' ? 'selected' : ''}>Kimia</option>
                    <option value="biologi" ${existingVideo && existingVideo.subject === 'biologi' ? 'selected' : ''}>Biologi</option>
                    <option value="bahasa-indonesia" ${existingVideo && existingVideo.subject === 'bahasa-indonesia' ? 'selected' : ''}>Bahasa Indonesia</option>
                    <option value="bahasa-inggris" ${existingVideo && existingVideo.subject === 'bahasa-inggris' ? 'selected' : ''}>Bahasa Inggris</option>
                </select>
            </div>
            <div class="form-group">
                <label>Link YouTube (watch?v= atau youtu.be)</label>
                <input type="text" id="videoUrl" 
                    placeholder="Contoh: https://www.youtube.com/watch?v=VIDEO_ID atau https://youtu.be/VIDEO_ID" 
                    value="${existingVideo ? (existingVideo.videoUrl || existingVideo.videoId || '') : ''}" 
                    required>
                <small style="color: var(--text-light); font-size: 0.85em;">Masukkan link YouTube lengkap atau video ID</small>
            </div>
            <div class="form-group">
                <label>Deskripsi</label>
                <textarea id="videoDesc" rows="3" required>${existingVideo ? existingVideo.description : ''}</textarea>
            </div>
            <div class="form-group">
                <label>Durasi (opsional)</label>
                <input type="text" id="videoDuration" value="${existingVideo ? existingVideo.duration : '30 menit'}" placeholder="30 menit">
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    modal.style.display = 'flex';
}

function saveVideo(e, index) {
    e.preventDefault();
    const videoList = JSON.parse(localStorage.getItem('adminVideo') || '[]');
    
    const videoUrlInput = document.getElementById('videoUrl').value.trim();
    const videoId = extractVideoId(videoUrlInput);
    const videoUrl = getYouTubeUrl(videoUrlInput);
    
    const video = {
        id: index !== null ? videoList[index].id : Date.now(),
        title: document.getElementById('videoTitle').value,
        subject: document.getElementById('videoSubject').value,
        videoId: videoId,
        videoUrl: videoUrl,
        description: document.getElementById('videoDesc').value,
        duration: document.getElementById('videoDuration').value || '30 menit',
        views: index !== null ? (videoList[index].views || '0') : '0',
        createdAt: index !== null ? videoList[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null) {
        videoList[index] = video;
    } else {
        videoList.push(video);
    }
    
    localStorage.setItem('adminVideo', JSON.stringify(videoList));
    closeAdminModal();
    loadAdminVideo();
    loadAdminStats();
    showMessage('Video berhasil disimpan!', 'success');
}

function deleteVideo(index) {
    if (confirm('Hapus video ini?')) {
        const videoList = JSON.parse(localStorage.getItem('adminVideo') || '[]');
        videoList.splice(index, 1);
        localStorage.setItem('adminVideo', JSON.stringify(videoList));
        loadAdminVideo();
        loadAdminStats();
        showMessage('Video berhasil dihapus!', 'success');
    }
}

function loadAdminTugas() {
    // Load tugas from localStorage (admin-managed) and combine with tugasData (dummy)
    let allTugas = [];
    
    // Load from localStorage first
    const adminTugas = JSON.parse(localStorage.getItem('adminTugas') || '[]');
    allTugas = [...adminTugas];
    
    // Add dummy data if localStorage is empty
    if (allTugas.length === 0) {
        Object.keys(tugasData).forEach(subject => {
            tugasData[subject].forEach(tugas => {
                allTugas.push({ ...tugas, subject });
            });
        });
    }
    
    const container = document.getElementById('tugasListAdmin');
    if (!container) return;
    container.innerHTML = '';
    
    if (allTugas.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light);">Belum ada tugas</p>';
        return;
    }
    
    allTugas.forEach((tugas, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        
        const subjectNames = {
            'matematika': 'Matematika',
            'fisika': 'Fisika',
            'kimia': 'Kimia',
            'biologi': 'Biologi',
            'bahasa-indonesia': 'Bahasa Indonesia',
            'bahasa-inggris': 'Bahasa Inggris'
        };
        
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${tugas.title}</h4>
                <p>${subjectNames[tugas.subject] || tugas.subject} | Deadline: ${new Date(tugas.deadline).toLocaleDateString('id-ID')} | Status: ${tugas.status === 'belum-dikumpulkan' ? 'Belum Dikumpulkan' : tugas.status === 'sudah-dikumpulkan' ? 'Sudah Dikumpulkan' : 'Terlambat'}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="openTugasAdminModal('edit', ${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteTugasAdmin(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function openTugasAdminModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    // Get tugas from localStorage and tugasData
    let allTugas = [];
    const adminTugas = JSON.parse(localStorage.getItem('adminTugas') || '[]');
    allTugas = [...adminTugas];
    
    if (allTugas.length === 0) {
        Object.keys(tugasData).forEach(subject => {
            tugasData[subject].forEach(tugas => {
                allTugas.push({ ...tugas, subject });
            });
        });
    }
    
    let existingTugas = null;
    if (index !== null && allTugas[index]) {
        existingTugas = allTugas[index];
    }
    
    const subjectNames = {
        'matematika': 'Matematika',
        'fisika': 'Fisika',
        'kimia': 'Kimia',
        'biologi': 'Biologi',
        'bahasa-indonesia': 'Bahasa Indonesia',
        'bahasa-inggris': 'Bahasa Inggris'
    };
    
    content.innerHTML = `
        <h2>${action === 'add' ? 'Tambah' : 'Edit'} Tugas</h2>
        <form onsubmit="saveTugasAdmin(event, ${index !== null ? index : 'null'})">
            <div class="form-group">
                <label>Judul Tugas</label>
                <input type="text" id="tugasTitle" value="${existingTugas ? existingTugas.title : ''}" required>
            </div>
            <div class="form-group">
                <label>Mata Pelajaran</label>
                <select id="tugasSubject" required>
                    <option value="matematika" ${existingTugas && existingTugas.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                    <option value="fisika" ${existingTugas && existingTugas.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                    <option value="kimia" ${existingTugas && existingTugas.subject === 'kimia' ? 'selected' : ''}>Kimia</option>
                    <option value="biologi" ${existingTugas && existingTugas.subject === 'biologi' ? 'selected' : ''}>Biologi</option>
                    <option value="bahasa-indonesia" ${existingTugas && existingTugas.subject === 'bahasa-indonesia' ? 'selected' : ''}>Bahasa Indonesia</option>
                    <option value="bahasa-inggris" ${existingTugas && existingTugas.subject === 'bahasa-inggris' ? 'selected' : ''}>Bahasa Inggris</option>
                </select>
            </div>
            <div class="form-group">
                <label>Deskripsi</label>
                <textarea id="tugasDesc" rows="3" required>${existingTugas ? existingTugas.description : ''}</textarea>
            </div>
            <div class="form-group">
                <label>Deadline</label>
                <input type="date" id="tugasDeadline" value="${existingTugas ? existingTugas.deadline : ''}" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    modal.style.display = 'flex';
}

function saveTugasAdmin(e, index) {
    e.preventDefault();
    const adminTugas = JSON.parse(localStorage.getItem('adminTugas') || '[]');
    
    // Get all tugas to find the one being edited
    let allTugas = [...adminTugas];
    if (allTugas.length === 0) {
        Object.keys(tugasData).forEach(subject => {
            tugasData[subject].forEach(tugas => {
                allTugas.push({ ...tugas, subject });
            });
        });
    }
    
    const tugas = {
        id: index !== null && allTugas[index] ? allTugas[index].id : Date.now(),
        title: document.getElementById('tugasTitle').value,
        subject: document.getElementById('tugasSubject').value,
        description: document.getElementById('tugasDesc').value,
        deadline: document.getElementById('tugasDeadline').value,
        status: index !== null && allTugas[index] ? allTugas[index].status : 'belum-dikumpulkan',
        createdAt: index !== null && allTugas[index] && allTugas[index].createdAt ? allTugas[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null && adminTugas[index]) {
        adminTugas[index] = tugas;
    } else if (index !== null && allTugas[index]) {
        // Editing dummy data, add to adminTugas
        adminTugas.push(tugas);
    } else {
        adminTugas.push(tugas);
    }
    
    localStorage.setItem('adminTugas', JSON.stringify(adminTugas));
    closeAdminModal();
    loadAdminTugas();
    showMessage('Tugas berhasil disimpan!', 'success');
}

function deleteTugasAdmin(index) {
    if (confirm('Hapus tugas ini?')) {
        const adminTugas = JSON.parse(localStorage.getItem('adminTugas') || '[]');
        
        // Get all tugas
        let allTugas = [...adminTugas];
        if (allTugas.length === 0) {
            Object.keys(tugasData).forEach(subject => {
                tugasData[subject].forEach(tugas => {
                    allTugas.push({ ...tugas, subject });
                });
            });
        }
        
        if (index < adminTugas.length) {
            adminTugas.splice(index, 1);
            localStorage.setItem('adminTugas', JSON.stringify(adminTugas));
        }
        
        loadAdminTugas();
        showMessage('Tugas berhasil dihapus!', 'success');
    }
}

function loadAdminAbsensi() {
    const absensiList = JSON.parse(localStorage.getItem('absensiList') || '[]');
    const container = document.getElementById('absensiListAdmin');
    if (!container) return;
    container.innerHTML = '';
    absensiList.forEach((absensi, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${absensi.subject} - ${new Date(absensi.date).toLocaleDateString('id-ID')}</h4>
                <p>Status: ${absensi.status}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-danger btn-small" onclick="deleteAbsensi(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function deleteAbsensi(index) {
    if (confirm('Hapus absensi ini?')) {
        const absensiList = JSON.parse(localStorage.getItem('absensiList') || '[]');
        absensiList.splice(index, 1);
        localStorage.setItem('absensiList', JSON.stringify(absensiList));
        loadAdminAbsensi();
        showMessage('Absensi berhasil dihapus!', 'success');
    }
}

function loadAdminNilai() {
    const nilaiList = JSON.parse(localStorage.getItem('nilaiList') || '[]');
    const container = document.getElementById('nilaiListAdmin');
    if (!container) return;
    container.innerHTML = nilaiList.length === 0 ? '<p style="text-align: center; color: var(--text-light);">Belum ada nilai</p>' : '';
    nilaiList.forEach((nilai, index) => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="admin-item-content">
                <h4>${nilai.title} - ${nilai.nilai}</h4>
                <p>${nilai.subject} | ${nilai.type}</p>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-secondary btn-small" onclick="openNilaiModal('edit', ${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteNilai(${index})">Hapus</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function openNilaiModal(action, index = null) {
    const modal = document.getElementById('adminModal');
    const content = document.getElementById('adminModalContent');
    
    let existingNilai = null;
    if (index !== null) {
        const nilaiList = JSON.parse(localStorage.getItem('nilaiList') || '[]');
        existingNilai = nilaiList[index];
    }
    
    content.innerHTML = `
        <h2>${action === 'add' ? 'Tambah' : 'Edit'} Nilai</h2>
        <form onsubmit="saveNilai(event, ${index !== null ? index : 'null'})">
            <div class="form-group">
                <label>Judul/Topik</label>
                <input type="text" id="nilaiTitle" value="${existingNilai ? existingNilai.title : ''}" required>
            </div>
            <div class="form-group">
                <label>Mata Pelajaran</label>
                <select id="nilaiSubject" required>
                    <option value="matematika" ${existingNilai && existingNilai.subject === 'matematika' ? 'selected' : ''}>Matematika</option>
                    <option value="fisika" ${existingNilai && existingNilai.subject === 'fisika' ? 'selected' : ''}>Fisika</option>
                    <option value="kimia" ${existingNilai && existingNilai.subject === 'kimia' ? 'selected' : ''}>Kimia</option>
                    <option value="biologi" ${existingNilai && existingNilai.subject === 'biologi' ? 'selected' : ''}>Biologi</option>
                    <option value="bahasa-indonesia" ${existingNilai && existingNilai.subject === 'bahasa-indonesia' ? 'selected' : ''}>Bahasa Indonesia</option>
                    <option value="bahasa-inggris" ${existingNilai && existingNilai.subject === 'bahasa-inggris' ? 'selected' : ''}>Bahasa Inggris</option>
                </select>
            </div>
            <div class="form-group">
                <label>Jenis</label>
                <select id="nilaiType" required>
                    <option value="tugas" ${existingNilai && existingNilai.type === 'tugas' ? 'selected' : ''}>Tugas</option>
                    <option value="quiz" ${existingNilai && existingNilai.type === 'quiz' ? 'selected' : ''}>Quiz</option>
                </select>
            </div>
            <div class="form-group">
                <label>Nilai</label>
                <input type="number" id="nilaiValue" min="0" max="100" value="${existingNilai ? existingNilai.nilai : ''}" required>
            </div>
            <div class="form-group">
                <label>Tanggal</label>
                <input type="date" id="nilaiDate" value="${existingNilai ? existingNilai.date : new Date().toISOString().split('T')[0]}" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    modal.style.display = 'flex';
}

function saveNilai(e, index) {
    e.preventDefault();
    const nilaiList = JSON.parse(localStorage.getItem('nilaiList') || '[]');
    
    const nilai = {
        id: index !== null ? nilaiList[index].id : Date.now(),
        title: document.getElementById('nilaiTitle').value,
        subject: document.getElementById('nilaiSubject').value,
        type: document.getElementById('nilaiType').value,
        nilai: parseInt(document.getElementById('nilaiValue').value),
        date: document.getElementById('nilaiDate').value,
        createdAt: index !== null ? nilaiList[index].createdAt : new Date().toISOString()
    };
    
    if (index !== null) {
        nilaiList[index] = nilai;
    } else {
        nilaiList.push(nilai);
    }
    
    localStorage.setItem('nilaiList', JSON.stringify(nilaiList));
    closeAdminModal();
    loadAdminNilai();
    showMessage('Nilai berhasil disimpan!', 'success');
}

function deleteNilai(index) {
    if (confirm('Hapus nilai ini?')) {
        const nilaiList = JSON.parse(localStorage.getItem('nilaiList') || '[]');
        nilaiList.splice(index, 1);
        localStorage.setItem('nilaiList', JSON.stringify(nilaiList));
        loadAdminNilai();
        showMessage('Nilai berhasil dihapus!', 'success');
    }
}

// Initialize pages
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'materi.html') {
        const selectedSubject = localStorage.getItem('selectedSubject') || 'matematika';
        loadMateriList(selectedSubject);
    }
    
    // Check admin auth
    if (currentPage === 'admin.html' || currentPage === 'admin-login.html' || currentPage === 'index.html' || currentPage === 'login.html') {
        const fullPath = window.location.pathname;
        if (fullPath.includes('/admin/')) {
            checkAdminAuth();
        }
    }
});

