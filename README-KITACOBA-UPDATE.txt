PEMBARUAN KITACOBA - TOKEN GLOBAL, KELOMPOK, AKUN SISWA, DAN REKAP KELAS

1. TOKEN UJIAN GLOBAL
- Admin > Pengaturan Ujian > Token Ujian Global.
- Satu token berlaku untuk seluruh mata pelajaran, selama token aktif dan waktu kedaluwarsa belum lewat.
- Siswa memasukkan token saat pertama kali memulai ujian. Otorisasi token dipakai untuk semua mapel selama sesi login siswa dan selama masa berlaku token.
- Token dapat dinonaktifkan atau diganti Admin.

2. PENGELOMPOKAN KELAS
- Admin > Kelompok Kelas.
- Tambahkan nama kelas di Daftar Kelas atau impor siswa melalui Excel (kelas dari Excel otomatis ditambahkan).
- Buat kelompok, pilih anggota kelas, lalu centang semua mata pelajaran yang dimiliki kelompok.
- Status ujian diatur per mata pelajaran. Mapel yang nonaktif tidak tampil di dashboard siswa.
- Satu kelas dapat dimasukkan ke kelompok yang relevan. Satu kelompok dapat memiliki banyak mapel.
- Soal pada bank soal harus menggunakan jenjang X/XI/XII sesuai tingkat kelompok. Kelas seperti "X IPAS 1" dipetakan ke jenjang X.

3. DATA SISWA DENGAN EXCEL
- Admin > Data Siswa > Download Template Excel Siswa.
- Kolom wajib: Nama, NISN, Kelas, Username, Password.
- Upload file Excel/CSV. Siswa dibuat oleh Admin; pendaftaran mandiri tidak digunakan.
- Username harus unik. NISN yang sudah ada akan diperbarui dari baris Excel.
- Simpan kolom NISN sebagai teks di Excel agar angka nol di depan tidak hilang.

4. DASHBOARD SISWA
- Login menggunakan Username dan Password dari Admin.
- Nama siswa, kelas, dan username ditampilkan setelah login.
- Mata pelajaran yang muncul hanya mapel aktif dari kelompok kelas siswa.

5. BANK SOAL
- Pilih mata pelajaran pada filter untuk melihat soal mapel tersebut saja.
- Pilih "Semua Mata Pelajaran" untuk melihat seluruh bank soal.

6. HASIL UJIAN
- Admin > Hasil Ujian > pilih kelas.
- Tabel menampilkan Nama, NISN, Kelas, lalu kolom nilai untuk setiap mata pelajaran terdaftar.
- Tombol Download Rekap Kelas menghasilkan satu file Excel khusus kelas tersebut.
- Nilai yang ditampilkan adalah hasil ujian terbaru siswa pada mapel terkait; tanda '-' berarti belum ada hasil.

CATATAN PENTING KEAMANAN DAN SINKRONISASI
- Jika Firebase Firestore aktif, data siswa, soal, kelompok, token, dan hasil disinkronkan ke Firestore.
- Pada implementasi frontend statis ini, password siswa tersimpan di data Firestore/localStorage. Ini belum setara autentikasi server yang aman untuk produksi. Sebelum ujian resmi, pindahkan verifikasi username/password dan validasi token/kelompok ke Cloud Functions atau backend tepercaya, serta atur Firestore Security Rules agar siswa hanya dapat membaca soal kelompoknya dan tidak dapat membaca kunci jawaban.
- Token pada frontend dapat diperiksa melalui kode browser; untuk perlindungan token yang kuat validasi wajib dilakukan di server.
- Pembatasan tab/fullscreen bergantung pada kemampuan browser dan bukan jaminan anti-kecurangan mutlak.
