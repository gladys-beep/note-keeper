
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
<img width="590" height="1280" alt="daftarcatatan" src="https://github.com/user-attachments/assets/dda4b725-ac11-485c-a6e1-e5cb20a65e29" />
<img width="590" height="1280" alt="daftarcatatan2" src="https://github.com/user-attachments/assets/8f3659cc-b223-4b19-af66-5c58b5027a03" />

### 2. Fitur Level 2
- Dark Mode
<img width="590" height="1280" alt="darkmode" src="https://github.com/user-attachments/assets/4a8e95d7-8f4f-4f3a-9a84-108c07e57e57" />

- Statistik Jumlah Catatan
<img width="1179" height="865" alt="statistik" src="https://github.com/user-attachments/assets/91e14f69-fd3e-42b3-b84c-a12fedd708eb" />

- Fitur Pencarian
<img width="590" height="1280" alt="fiturpencarian" src="https://github.com/user-attachments/assets/b4295a81-845a-4d52-a3fd-2a998279043f" />

- Catatan yang sudah ditandai selesai
<img width="590" height="1280" alt="catatansudahditandai" src="https://github.com/user-attachments/assets/a2da08b9-5717-448b-85c7-8ebb8a060d99" />

### 3. Bukti Persistence - Sebelum Aplikasi Ditutup
<img width="590" height="1280" alt="sebelumditutup" src="https://github.com/user-attachments/assets/7a1160f6-bd11-4a69-bafd-186c3130a014" />

### 4. Bukti Persistence - Setelah Aplikasi Dibuka Kembali
<img width="590" height="1280" alt="setelahdibuka" src="https://github.com/user-attachments/assets/d75e75d2-e20f-48da-82c1-fe4f8ece0f69" />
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

## 🔗 Link Expo Snack

https://snack.expo.dev/@gladys_expo/note-keeper

## 🔗 Link Google Docs TP24
----

## 💾 Penyimpanan Data

Aplikasi menggunakan AsyncStorage untuk menyimpan data catatan secara lokal.

- Data catatan disimpan dalam format JSON.
- `JSON.stringify()` digunakan untuk mengubah array catatan menjadi string.
- `JSON.parse()` digunakan untuk membaca kembali data dari storage.
- `useEffect()` digunakan untuk memuat data ketika aplikasi pertama kali dibuka.

## 👨‍💻 Developer

Nama: Gladys Huang 
NIM: 253303620001
Mata Kuliah: Pemrograman Mobile (Java Berbasis Android)
