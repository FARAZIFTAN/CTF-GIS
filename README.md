# 🗺️ GIS Capture The Flag (CTF) - Indonesia

Website GIS CTF berbasis frontend static yang interaktif untuk menjelajahi lokasi-lokasi terkenal di Indonesia sambil memecahkan challenge CTF sederhana.

---

## 🤔 Ini Website Apa Sih? (Penjelasan Sederhana)

### Bayangkan seperti ini:

**Kamu lagi main game harta karun digital tapi menggunakan peta Indonesia yang interaktif!** 🗺️🎮

### Cara Mainnya Gampang:

1. **Buka peta Indonesia** di website 
2. **Lihat marker merah** di berbagai kota (Jakarta, Bali, Jogja, dll)
3. **Klik marker** untuk baca petunjuk/teka-teki
4. **Cari jawabannya** berdasarkan pengetahuan tentang tempat itu
5. **Masukkan "Flag"** (password rahasia) kalau kamu tahu jawabannya
6. **Marker jadi hijau** kalau benar! ✅
7. **Kumpulkan semua flag** untuk menang! 🎉

### Contoh Challenge:

> **Lokasi:** Monumen Nasional (Jakarta)  
> **Petunjuk:** "Tahun kemerdekaan Indonesia + MONAS"  
> **Jawaban:** `CTF{1945_MONAS}` ← Ini yang kamu ketik!

---

## 🎯 Gunanya Untuk Apa Sih?

### 1. **Belajar Geografi Indonesia dengan Cara Seru** 📚
   - Kenalan dengan landmark terkenal Indonesia
   - Belajar lokasi geografis kota-kota besar
   - Tahu sejarah dan fakta unik tiap tempat
   - **Lebih asik dari pada baca buku!** 😎

### 2. **Pengenalan Teknologi GIS (Geographic Information System)** 🌍
   - Belajar pakai peta interaktif (Leaflet.js)
   - Mengerti konsep koordinat geografis (latitude, longitude)
   - Tau cara kerja sistem pemetaan digital
   - **Cocok untuk tugas kuliah/sekolah!** 📖

### 3. **Latihan Problem Solving & Logical Thinking** 🧠
   - Baca petunjuk → Mikir → Cari jawaban → Submit
   - Melatih kemampuan analisis
   - Belajar format CTF (Capture The Flag)
   - **Berguna untuk lomba coding/cybersecurity!**

### 4. **Portfolio Project untuk Belajar Web Development** 💻
   - **100% HTML, CSS, JavaScript murni** (no framework!)
   - Belajar integrasi library pihak ketiga (Leaflet.js)
   - Paham konsep responsive design
   - Cocok buat ditaro di CV/portfolio! 🌟

### 5. **Demo untuk Presentasi/Tugas Akademik** 🎓
   - Bisa langsung dibuka di browser (no backend!)
   - Deploy gratis di GitHub Pages
   - Gampang dijelasin ke dosen/teman
   - **Pasti menarik perhatian!** ⭐

---

## 👥 Cocok Untuk Siapa?

✅ **Mahasiswa Informatika/GIS** - Buat tugas atau project
✅ **Pelajar SMA/SMK** - Belajar web programming
✅ **Web Developer Pemula** - Portfolio project
✅ **Guru/Dosen** - Media pembelajaran interaktif
✅ **Siapa aja yang suka geografi Indonesia!** 🇮🇩

---

## 💡 Kenapa Menarik?

- ✨ **Interaktif** - Bukan cuma baca, tapi main langsung!
- 🎮 **Game-based Learning** - Belajar sambil bermain
- 🇮🇩 **Konten Lokal Indonesia** - Familiar dan relate
- 📱 **Bisa dibuka di HP** - Responsive design
- 🆓 **Gratis & Open Source** - Bebas dimodifikasi
- ⚡ **No Installation** - Langsung buka, langsung main!

---

## 📋 Fitur Utama

- ✅ **Peta Interaktif** - Menggunakan Leaflet.js dan OpenStreetMap
- ✅ **8 Lokasi Challenge** - Tersebar di berbagai wilayah Indonesia
- ✅ **Validasi Flag** - Format CTF{...} dengan validasi real-time
- ✅ **Responsive Design** - Mobile-first, optimal di semua perangkat
- ✅ **Progress Tracking** - Otomatis tersimpan di localStorage
- ✅ **Modern UI/UX** - Clean, professional, dengan animasi halus
- ✅ **No Backend Required** - 100% frontend static

## 🎯 Lokasi Challenge

1. **Monumen Nasional** - Jakarta (Easy)
2. **Gedung Sate** - Bandung (Easy)
3. **Candi Borobudur** - Magelang (Medium)
4. **Tugu Yogyakarta** - Yogyakarta (Medium)
5. **Jembatan Suramadu** - Surabaya-Madura (Medium)
6. **Tanah Lot** - Bali (Hard)
7. **Bunaken** - Sulawesi Utara (Hard)
8. **Raja Ampat** - Papua Barat (Hard)

## 🚀 Cara Menggunakan

### Opsi 1: Buka Langsung (Termudah) ⚡

1. Clone atau download repository ini
2. **Double-click** file `index.html` atau klik kanan → **Open with Browser**
3. Website langsung berjalan! ✅

### Opsi 2: Menggunakan Local Server (Direkomendasikan untuk Development)

```bash
# Menggunakan Python 3
python -m http.server 8000

# Menggunakan Node.js (http-server)
npx http-server

# Menggunakan PHP
php -S localhost:8000
```

Lalu akses di browser: `http://localhost:8000`

### Deploy ke GitHub Pages

1. Push repository ke GitHub
2. Masuk ke Settings → Pages
3. Pilih branch `main` dan folder `/root`
4. Save dan tunggu deployment selesai
5. Website akan tersedia di `https://username.github.io/repository-name`

## 📁 Struktur File

```
CTF-GIS/
├── index.html      # Struktur HTML utama + JavaScript inline
├── style.css       # Styling dan responsive design
├── main.js         # (Deprecated - sudah digabung ke index.html)
├── map.js          # (Deprecated - sudah digabung ke index.html)
└── README.md       # Dokumentasi
```

> **Note**: Semua JavaScript sudah digabung ke dalam `index.html` untuk menghindari CORS error dan memudahkan deployment.

## 🎮 Cara Bermain

1. **Jelajahi Peta** - Lihat marker merah di berbagai lokasi Indonesia
2. **Klik Marker** - Untuk membuka detail challenge
3. **Baca Petunjuk** - Setiap challenge memiliki hint
4. **Submit Flag** - Masukkan flag dengan format `CTF{...}`
5. **Selesaikan Semua** - Challenge solved ditandai marker hijau
6. **Win!** - Kumpulkan semua flag untuk menyelesaikan game

## 🔧 Teknologi yang Digunakan

- **Vanilla JavaScript ES6** - No framework, no build tools
- **CSS3** - Modern styling dengan CSS Variables
- **JavaScript ES6 Modules** - Vanilla JS tanpa framework
- **Leaflet.js v1.9.4** - Interactive map library
- **OpenStreetMap** - Map tiles provider

## 🎨 Desain Highlights

- **Color Scheme**: Biru, hijau, dan netral modern
- **Typography**: System fonts untuk performa optimal
- **Animations**: Smooth transitions dan hover effects
- **Icons**: Emoji dan custom marker SVG
- **Layout**: Flexbox dan Grid untuk responsiveness

## 💡 Tips untuk Developer

### Menambaindex.html` pada array `challenges` (di dalam tag `<script>`)

Edit file `map.js` pada array `challenges`:

```javascript
{
    id: 9,
    name: "Nama Lokasi",
    location: "Kota, Provinsi",
    coordinates: [-latitude, longitude],
    description: "Deskripsi dan hint challenge",
    difficulty: "easy|medium|hard",
    flag: "CTF{FLAG_ANDA}",
    solved: false
}
```

### Mengubah Warna Theme

Edit CSS variables di `style.css`:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #27ae60;
    /* ... */
}
```

### Debug Mode

Buka browser console dan ketik:

```javascript
// Lihat semua challenges
ctfDebug.challenges

// Lihat current score
ctfDebug.getScore()

// Reset game
ctfDebug.resetGame()
```

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Lisensi

Educational Purpose - Free to use for academic projects

## 👨‍💻 Kontribusi

Silakan fork, modifikasi, dan ajukan pull request untuk improvement!

## 🙏 Credits

- **Leaflet.js** - https://leafletjs.com/
- **OpenStreetMap** - https://www.openstreetmap.org/
- **Icons** - Emoji Unicode

---

**Dibuat untuk keperluan pembelajaran Sistem Informasi Geografis**

© 2026 GIS CTF Indonesia