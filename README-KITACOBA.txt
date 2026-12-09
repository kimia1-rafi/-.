KITACOBA — MODERN EDUCATION PLATFORM
====================================

Paket ini merupakan pembaruan tampilan dan penyesuaian dasar dari project TO TKA sebelumnya.

BRANDING
- Logo utama: kitacoba-logo.webp
- Favicon / ikon browser: kitacoba-icon.webp
- Tema utama: navy gelap, cyan, biru elektrik, dan ungu
- Tema terang dapat dipilih dari tombol tema di header
- Tampilan responsif untuk desktop dan HP

PENYESUAIAN YANG SUDAH DITERAPKAN
- Identitas halaman dan logo diganti menjadi KITACOBA
- Favicon dan apple touch icon menggunakan ikon KITACOBA
- Tema visual seluruh komponen diperbarui
- Tombol Admin disembunyikan pada layar HP
- Registrasi siswa menggunakan Nama, NISN, dan kelas X/XI/XII
- Login siswa menggunakan NISN tanpa Firebase Authentication
- Halaman selesai siswa tidak menampilkan nilai atau pembahasan
- Dashboard Admin menampilkan ringkasan jumlah soal, siswa, mapel, dan hasil

PENTING — BATASAN VERSI INI
Project asal belum memiliki seluruh modul yang dijabarkan dalam spesifikasi. Fitur token ujian, jadwal dan status ujian, pengelolaan kelas terpisah, perubahan password admin melalui pengaturan, sinkronisasi jawaban real-time, serta seluruh kontrol keamanan tingkat server belum selesai diimplementasikan pada versi ini. Jangan anggap fitur-fitur tersebut sudah aktif.

KEAMANAN
- Login siswa berbasis NISN saja tidak membuktikan identitas siswa. Untuk penggunaan ujian resmi, perlu verifikasi tambahan atau kode akses yang dikelola server.
- Password Admin versi asal masih diperiksa dengan nilai hardcoded di script.js (cari fungsi adminMasuk). Ganti sebelum dipublikasikan. Jangan mengandalkan pemeriksaan password di JavaScript untuk keamanan produksi.
- Firebase config pada firebase-config.js masih berupa placeholder. Isi dengan konfigurasi project Firebase yang benar.
- Firestore Security Rules dan Cloud Functions perlu disiapkan sebelum menyimpan data ujian sungguhan.
- Pembatasan tab/fullscreen di browser hanya bersifat deteksi dan tidak bisa menjamin anti-kecurangan sepenuhnya.

CARA MENJALANKAN
1. Ekstrak ZIP.
2. Isi konfigurasi Firebase pada firebase-config.js jika memakai Firestore.
3. Jalankan melalui local web server atau deploy isi folder ke hosting statis.
4. Jangan gunakan untuk ujian resmi sebelum autentikasi admin, aturan Firestore, token, jadwal, dan kontrol keamanan server diselesaikan.
