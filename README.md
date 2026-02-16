# 📱 Trading Journal Mobile

**Professional Trading Journal untuk Android & iOS**

Track, analyze, dan improve your trading performance - langsung dari HP Anda!

---

## ✨ Fitur Lengkap

### 📊 Dashboard Real-Time
- **Total P/L** dengan warna dinamis
- **Win Rate** percentage
- **Average Win & Loss** per trade
- **Recent Trades** dengan quick access
- **Equity Curve** chart untuk melihat progress

### 📋 Trade Management
- Add trade dengan cepat (FAB button)
- Edit trade dengan tap
- Auto-calculate P/L (dollar & percentage)
- Support Long dan Short positions
- Notes untuk setiap trade

### 📈 Statistics & Analytics
- Total trades, wins, losses
- Largest win & largest loss
- Profit factor calculation
- Win/Loss pie chart
- Detailed performance metrics

### 💾 Data Management
- **Auto-save** - Data tersimpan otomatis
- **Export CSV** - Untuk analisis di Excel
- **Backup** - Full backup ke file
- **Offline-first** - Bekerja tanpa internet

### 🎨 Modern Mobile UI
- Dark theme optimized untuk mobile
- Bottom navigation untuk easy reach
- FAB button untuk quick add
- Swipe gestures
- Native app feel
- Smooth animations

---

## 📥 Cara Install di HP Android

### Metode 1: Install sebagai PWA (Progressive Web App)

**Paling Mudah - Tidak perlu APK!**

1. **Buka di Browser HP**
   - Upload file `index.html` ke web hosting (gratis: Netlify, Vercel, GitHub Pages)
   - Atau jalankan local server: `python -m http.server 8000`
   - Buka di Chrome Android

2. **Install App**
   - Klik menu (3 titik) di Chrome
   - Pilih "Add to Home screen" atau "Install app"
   - Aplikasi akan muncul di home screen seperti app biasa!

3. **Selesai!**
   - Buka dari home screen
   - Aplikasi berjalan fullscreen seperti native app
   - Bisa digunakan offline setelah dibuka pertama kali

### Metode 2: Build APK (Untuk distribusi)

Jika ingin membuat file APK untuk dibagikan ke orang lain:

1. **Install Cordova** (sekali saja)
   ```bash
   npm install -g cordova
   ```

2. **Create Cordova Project**
   ```bash
   cordova create TradingJournal com.tradingjournalpro.app "Trading Journal"
   cd TradingJournal
   ```

3. **Copy Files**
   - Copy semua file (index.html, app.js, manifest.json, dll) ke folder `www/`

4. **Add Android Platform**
   ```bash
   cordova platform add android
   ```

5. **Build APK**
   ```bash
   cordova build android --release
   ```

6. **File APK ada di:**
   `platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk`

7. **Sign APK** (optional, untuk Play Store)
   ```bash
   # Generate keystore
   keytool -genkey -v -keystore my-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
   
   # Sign APK
   jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore my-release-key.jks app-release-unsigned.apk my-key-alias
   
   # Zipalign
   zipalign -v 4 app-release-unsigned.apk TradingJournal.apk
   ```

---

## 📱 Cara Install di iPhone (iOS)

### Install sebagai PWA:

1. **Buka di Safari**
   - Buka URL aplikasi di Safari (bukan Chrome!)

2. **Add to Home Screen**
   - Tap tombol Share (kotak dengan panah)
   - Scroll dan tap "Add to Home Screen"
   - Tap "Add"

3. **Selesai!**
   - App icon muncul di home screen
   - Buka seperti app native

---

## 🚀 Quick Start Guide

### Cara Pakai (Super Mudah):

1. **Buka Aplikasi**
   - Tap icon di home screen

2. **Tambah Trade Pertama**
   - Tap tombol `+` (FAB) di kanan bawah
   - Isi detail trade:
     - Date
     - Symbol (contoh: EURUSD, XAUUSD)
     - Type (Long/Short)
     - Size (lot)
     - Entry price
     - Exit price
     - Notes (optional)
   - Tap "Save"

3. **Lihat Statistics**
   - Dashboard: Overview lengkap
   - Trades: List semua trades
   - Stats: Detailed analytics
   - Settings: Export & backup

4. **Navigation**
   - Bottom nav bar untuk pindah halaman
   - Tap trade card untuk edit
   - Swipe untuk delete (coming soon)

---

## 📊 Tips Menggunakan Trading Journal

### 1. Catat Setiap Trade
✅ Jangan skip satupun trade  
✅ Input segera setelah close position  
✅ Jangan tunggu akhir hari/minggu  

### 2. Tulis Notes Lengkap
Record:
- Kenapa entry di posisi ini?
- Apa yang Anda rasakan saat trading?
- Apakah sesuai trading plan?
- Apa pelajaran dari trade ini?

### 3. Review Rutin
📅 **Setiap Minggu:**
- Check equity curve
- Review win rate
- Identifikasi pattern
- Adjust strategy

📅 **Setiap Bulan:**
- Export ke Excel
- Analisis mendalam
- Set goals baru

### 4. Focus on Process
❌ Jangan fokus hanya pada P/L  
✅ Fokus pada eksekusi trading plan  
✅ Track apakah trade "good decision" atau "bad decision"  
✅ Profit akan follow jika process benar  

---

## 💾 Backup & Export

### Export ke Excel:
1. Tap Settings (⚙️)
2. Tap "Export Data (CSV)"
3. File akan ter-download
4. Buka di Excel/Google Sheets

### Backup Full Data:
1. Tap Settings
2. Tap "Backup All Data"
3. File JSON akan ter-download
4. Simpan di Google Drive/Dropbox

### Restore Data:
- Coming soon in next version
- Sementara, manual copy-paste data

---

## 🔐 Privacy & Security

✅ **100% Local Storage** - Data di HP Anda saja  
✅ **No Cloud** - Tidak ada sync ke server  
✅ **No Account** - Tidak perlu login  
✅ **No Tracking** - Zero analytics  
✅ **Open Source** - Bisa review kode  

**Your Data = Your Privacy!**

---

## ⚡ Performance

- **Lightweight** - Hanya ~500KB total
- **Fast** - Instant load time
- **Offline** - Work without internet
- **Battery Friendly** - Minimal battery usage
- **Storage Efficient** - Hanya butuh ~1-2MB untuk 1000 trades

---

## 🎨 Screenshots

(Buka aplikasi untuk melihat tampilan sebenarnya!)

**Dashboard:**
- Total P/L dengan color coding
- Win rate percentage
- Average win/loss
- Equity curve chart
- Recent trades list

**All Trades:**
- Semua trades dengan filter
- Filter by type (Long/Short/Win/Loss)
- Filter by time (Today/Week/Month)
- Quick edit dengan tap

**Statistics:**
- Detailed performance metrics
- Win/Loss distribution chart
- Largest win/loss
- Profit factor

**Settings:**
- Export CSV
- Backup data
- Clear all data
- About app

---

## 🆘 Troubleshooting

### App tidak bisa di-install
- Pastikan menggunakan Chrome (Android) atau Safari (iOS)
- Pastikan koneksi internet stabil saat first install
- Clear browser cache dan coba lagi

### Data hilang setelah clear browser data
- Data tersimpan di localStorage browser
- Jika clear browser data, data akan hilang
- **Solusi:** Rutin backup data!

### Chart tidak muncul
- Pastikan sudah ada minimal 2 trades
- Scroll ke bawah, chart ada di dashboard
- Refresh page (swipe down)

### Aplikasi lambat
- Clear app cache
- Restart app
- Backup data lalu reinstall

---

## 📱 Hosting Options

Untuk host aplikasi agar bisa diakses online:

### 1. GitHub Pages (Gratis)
```bash
# Upload ke GitHub repo
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/trading-journal.git
git push -u origin main

# Enable GitHub Pages di repo settings
# URL: https://username.github.io/trading-journal
```

### 2. Netlify (Gratis)
- Drag & drop folder ke netlify.com
- Instant deploy!
- Custom domain support

### 3. Vercel (Gratis)
- Import GitHub repo
- Auto deploy
- Fast CDN

### 4. Firebase Hosting (Gratis)
```bash
firebase init
firebase deploy
```

---

## 🔄 Update & Changelog

### Version 1.0.0 (Current)
- ✅ Initial release
- ✅ Full trade management
- ✅ Real-time statistics
- ✅ Charts & visualization
- ✅ Export & backup
- ✅ PWA support
- ✅ Offline functionality

### Coming Soon (v1.1.0)
- 📸 Screenshot trades
- 📷 Attach chart images
- 🏷️ Tags untuk trade categories
- 🔔 Reminders & notifications
- ☁️ Optional cloud sync
- 🌐 Multi-language support

---

## 💡 FAQs

**Q: Apakah gratis?**  
A: 100% gratis, selamanya!

**Q: Perlu internet?**  
A: Hanya saat pertama kali install. Setelah itu bisa offline.

**Q: Data aman?**  
A: Ya! Data tersimpan di HP Anda, tidak ada cloud/server.

**Q: Bisa sync antar device?**  
A: Belum. Gunakan Export/Backup untuk pindah data.

**Q: Support iOS?**  
A: Ya! Install via Safari → Add to Home Screen.

**Q: Ukuran file?**  
A: Sangat kecil, total ~500KB.

**Q: Butuh login?**  
A: Tidak! Langsung pakai.

**Q: Untuk crypto trading?**  
A: Bisa! Untuk semua jenis trading.

---

## 📞 Support

Jika ada pertanyaan atau masalah:
1. Baca FAQ di atas
2. Check Troubleshooting section
3. Pastikan app sudah versi terbaru

---

## 📄 License

MIT License - Free to use and modify

---

## 🙏 Credits

Built with:
- Vanilla JavaScript (no framework!)
- Chart.js for charts
- Tailwind CSS for styling
- PWA technology

---

**Happy Trading! 📈💰**

Remember: The best traders are the ones who journal consistently!

---

## 🎯 Pro Tips

1. **Trade Size** - Always record accurate position size
2. **Entry Timing** - Note market conditions saat entry
3. **Exit Reasoning** - Catat kenapa exit (TP/SL/manual)
4. **Emotions** - Track emotional state (calm/fear/greedy)
5. **Mistakes** - Jangan takut catat kesalahan
6. **Patterns** - Review untuk find winning patterns
7. **Risk Management** - Track risk per trade
8. **Consistency** - Journal every single trade!

---

**Install now and start tracking your trades like a pro! 🚀**
