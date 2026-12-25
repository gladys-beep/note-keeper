# 📝 NoteKeeper

**NoteKeeper** adalah aplikasi pencatat sederhana berbasis **React Native Expo**. Aplikasi ini memungkinkan pengguna untuk membuat, melihat, menandai, dan menghapus catatan dengan mudah.

NoteKeeper menggunakan **AsyncStorage** untuk menyimpan data secara lokal sehingga catatan tetap tersimpan meskipun aplikasi ditutup dan dibuka kembali.

---

## ✨ Fitur Aplikasi

### Level 1 — Fitur Wajib

- **Create:** Menambahkan catatan baru.
- **Read:** Menampilkan daftar catatan menggunakan `FlatList`.
- **Update:** Mengubah status catatan menjadi selesai atau belum selesai.
- **Delete:** Menghapus satu catatan maupun seluruh catatan.
- **Persistence:** Menyimpan data secara lokal menggunakan AsyncStorage.
- **Validasi Input:** Mencegah pengguna menambahkan catatan kosong.

### Level 2 — Fitur Tambahan

Fitur tambahan yang berhasil diimplementasikan:

- [x] **Toggle Complete:** Menandai catatan sebagai selesai atau belum selesai.
- [x] **Search:** Mencari catatan berdasarkan teks.
- [x] **Saved Statistics:** Menampilkan total catatan yang pernah dibuat, jumlah catatan saat ini, dan jumlah catatan selesai.
- [x] **Dark Mode:** Mengubah tampilan aplikasi menjadi mode gelap atau terang serta menyimpan pilihan tema.
- [x] **Delete Confirmation:** Menampilkan konfirmasi sebelum catatan dihapus.

### Level 3 — Fitur Bonus

- **Kategori / Tag:** Mengelompokkan catatan ke dalam kategori Kuliah, Pribadi, Pekerjaan, dan Lainnya.
- **Timestamp:** Menampilkan tanggal dan waktu pembuatan catatan.
- **Sorting:** Mengurutkan atau menyaring catatan berdasarkan Terbaru, A-Z, dan Selesai.

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React Native | Membangun antarmuka aplikasi |
| Expo | Menjalankan dan mengembangkan aplikasi |
| JavaScript | Bahasa pemrograman |
| AsyncStorage | Penyimpanan data lokal |
| FlatList | Menampilkan daftar catatan |
| Expo Go | Menguji aplikasi pada perangkat HP |

---

## 📱 Screenshot Aplikasi

### 1. Tampilan Daftar Catatan

Berikut merupakan tampilan halaman utama dan daftar catatan yang tersimpan.

![Daftar Catatan](https://github.com/user-attachments/assets/dda4b725-ac11-485c-a6e1-e5cb20a65e29)

![Daftar Catatan](https://github.com/user-attachments/assets/8f3659cc-b223-4b19-af66-5c58b5027a03)

### 2. Implementasi Fitur Level 2

**a. Dark Mode**

Pengguna dapat mengubah tampilan aplikasi menjadi mode gelap.

![Dark Mode](https://github.com/user-attachments/assets/4a8e95d7-8f4f-4f3a-9a84-108c07e57e57)

**b. Statistik Catatan**

Aplikasi menampilkan jumlah catatan yang pernah dibuat, jumlah catatan saat ini, dan jumlah catatan yang telah selesai.

![Statistik Catatan](https://github.com/user-attachments/assets/91e14f69-fd3e-42b3-b84c-a12fedd708eb)

**c. Fitur Pencarian**

Pengguna dapat mencari catatan berdasarkan kata atau teks.

![Fitur Pencarian](https://github.com/user-attachments/assets/b4295a81-845a-4d52-a3fd-2a998279043f)

**d. Toggle Complete**

Pengguna dapat menandai catatan sebagai selesai.

![Catatan Selesai](https://github.com/user-attachments/assets/a2da08b9-5717-448b-85c7-8ebb8a060d99)

### 3. Bukti Persistence — Sebelum Aplikasi Ditutup

Screenshot menunjukkan tiga catatan yang tersimpan sebelum aplikasi ditutup.

![Persistence Sebelum](https://github.com/user-attachments/assets/7a1160f6-bd11-4a69-bafd-186c3130a014)

### 4. Bukti Persistence — Setelah Aplikasi Dibuka Kembali

Setelah aplikasi ditutup dan dibuka kembali, catatan yang sebelumnya disimpan tetap tersedia.

![Persistence Sesudah](https://github.com/user-attachments/assets/d75e75d2-e20f-48da-82c1-fe4f8ece0f69)

---

## 🚀 Cara Menjalankan Aplikasi

Ikuti langkah-langkah berikut untuk menjalankan NoteKeeper:

**1. Clone repository**

```bash
git clone https://github.com/USERNAME/NoteKeeper.git
```

**2. Masuk ke folder project**

```bash
cd NoteKeeper
```

**3. Install dependencies**

```bash
npm install
```

**4. Jalankan aplikasi**

```bash
npx expo start
```

**5. Buka aplikasi**

Scan QR Code menggunakan aplikasi Expo Go pada HP untuk menjalankan NoteKeeper.

---

## 🔗 Link Project

- **GitHub Repository:** https://github.com/gladys-beep/note-keeper.git
- **Expo Snack:** https://snack.expo.dev/@gladys_expo/note-keeper
- **Google Docs TP24:** https://docs.google.com/document/d/1j5jPOZj4k5VWwnBRFGgC4UzvvVoE-b0YhaL7A56hwEY/edit?usp=sharing

---

## 💾 Penyimpanan Data

NoteKeeper menggunakan **AsyncStorage** sebagai media penyimpanan data lokal.

Mekanisme penyimpanan yang digunakan:

- `JSON.stringify()` untuk mengubah data catatan berbentuk array menjadi string JSON sebelum disimpan.
- `JSON.parse()` untuk mengubah string JSON menjadi data kembali ketika dibaca.
- `useEffect()` untuk memuat data dari AsyncStorage ketika aplikasi pertama kali dibuka.

Dengan mekanisme tersebut, data catatan tetap tersedia meskipun aplikasi ditutup dan dibuka kembali.

---

## 👨‍💻 Developer

| Informasi | Keterangan |
|---|---|
| Nama | Gladys Huang |
| NIM | 253303620001 |
| Mata Kuliah | Pemrograman Mobile (Java Berbasis Android) |

---

**NoteKeeper - Aplikasi pencatat sederhana dengan penyimpanan permanen.**
