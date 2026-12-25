
# 📝 NoteKeeper

NoteKeeper adalah aplikasi pencatat sederhana berbasis React Native Expo yang memungkinkan pengguna membuat, melihat, mengubah status, dan menghapus catatan. Aplikasi ini menggunakan AsyncStorage untuk menyimpan data secara lokal sehingga catatan tetap tersedia meskipun aplikasi ditutup dan dibuka kembali.

## ✨ Fitur Aplikasi

### Level 1 - Fitur Wajib
- **Create:** Menambahkan catatan baru.
- **Read:** Menampilkan daftar catatan menggunakan FlatList.
- **Update:** Mengubah status catatan menjadi selesai atau belum selesai.
- **Delete:** Menghapus satu catatan atau seluruh catatan.
- **Persistence:** Menyimpan data menggunakan AsyncStorage.
- Validasi agar catatan tidak boleh kosong.

### Level 2 - Fitur Tambahan

Fitur Level 2 yang dipilih dan diimplementasikan:

- [x] **Toggle Complete:** Menandai catatan sebagai selesai.
- [x] **Search:** Mencari catatan berdasarkan teks.
- [x] **Saved Statistics:** Menampilkan total catatan dibuat dan jumlah catatan selesai.
- [x] **Dark Mode:** Mengubah tampilan terang dan gelap serta menyimpan pilihan tema.
- [x] **Delete Confirmation:** Konfirmasi sebelum menghapus catatan.

### Level 3 - Fitur Bonus
- **Kategori / Tag:** Catatan dapat dikelompokkan ke kategori Kuliah, Pribadi, Pekerjaan, dan Lainnya.
- **Timestamp:** Menampilkan tanggal dan waktu pembuatan catatan.
- **Sorting:** Mengurutkan catatan berdasarkan Terbaru, A-Z, dan Selesai.

## 🛠️ Tech Stack

- React Native
- Expo
- JavaScript
- AsyncStorage
- React Native FlatList
- Expo Go

## 📱 Screenshot Aplikasi

### 1. Tampilan Daftar Catatan
![Tampilan Daftar Catatan](screenshots/daftar-catatan.jpg)

### 2. Fitur Level 2
![Fitur Level 2](screenshots/fitur-level-2.jpg)

### 3. Bukti Persistence - Sebelum Aplikasi Ditutup
![Sebelum Aplikasi Ditutup](screenshots/persistence-sebelum.jpg)

### 4. Bukti Persistence - Setelah Aplikasi Dibuka Kembali
![Setelah Aplikasi Dibuka Kembali](screenshots/persistence-sesudah.jpg)

## 🚀 Cara Menjalankan Aplikasi

1. Clone repository:

   ```bash
   git clone https://github.com/USERNAME/NoteKeeper.git
   ```

2. Masuk ke folder project:

   ```bash
   cd NoteKeeper
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npx expo start
   ```

5. Scan QR Code menggunakan aplikasi Expo Go di HP.

## 🔗 Expo Snack

Coba aplikasi NoteKeeper secara langsung melalui Expo Snack:

[Klik di sini untuk membuka NoteKeeper di Expo Snack](LINK_EXPO_SNACK_KAMU)

## 💾 Penyimpanan Data

Aplikasi menggunakan AsyncStorage untuk menyimpan data catatan secara lokal.

- Data catatan disimpan dalam format JSON.
- `JSON.stringify()` digunakan untuk mengubah array catatan menjadi string.
- `JSON.parse()` digunakan untuk membaca kembali data dari storage.
- `useEffect()` digunakan untuk memuat data ketika aplikasi pertama kali dibuka.

## 👨‍💻 Developer

Nama: [Nama Lengkap]  
NIM: [NIM]  
Mata Kuliah: [Nama Mata Kuliah]
