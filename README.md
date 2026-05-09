# PROJEKUTS-WEB

Proyek web sederhana untuk aplikasi kas kelas menggunakan PHP, HTML, CSS, dan JavaScript.

## Deskripsi

Aplikasi ini dirancang untuk mengelola kas kelas dengan fitur-fitur dasar seperti pencatatan pemasukan dan pengeluaran.

## Teknologi yang Digunakan

- **PHP**: Untuk backend dan logika server
- **HTML**: Struktur halaman web
- **CSS**: Styling dan tampilan
- **JavaScript**: Interaktivitas dan logika frontend

## Struktur Proyek

```
PROJEKUTS-WEB/
├── index.php              # Halaman utama
├── kas_kelas_app.html     # Aplikasi kas kelas
├── assets/
│   ├── app.js             # JavaScript utama
│   └── styles.css         # Styling CSS
└── partials/
    ├── footer.php         # Footer halaman
    ├── head.php           # Header halaman
    └── pages.php          # Halaman-halaman tambahan
```

## Cara Menjalankan

1. **Persyaratan Sistem**:
   - XAMPP (atau server web lainnya dengan PHP)
   - Browser web

2. **Instalasi**:
   - Pastikan XAMPP terinstal di sistem Anda.
   - Salin folder proyek ini ke dalam direktori `htdocs` XAMPP (misalnya: `C:\xampp\htdocs\PROJEKUTS-WEB`).

3. **Menjalankan Server**:
   - Jalankan XAMPP Control Panel.
   - Start modul Apache dan MySQL.
   - Buka browser dan akses: `http://localhost/PROJEKUTS-WEB/`

4. **Akses Aplikasi**:
   - Halaman utama: `http://localhost/PROJEKUTS-WEB/index.php`
   - Aplikasi Kas Kelas: `http://localhost/PROJEKUTS-WEB/kas_kelas_app.html`

## Kredensial Login

- **Username**: demo
- **Password**: demo123

Gunakan kredensial ini untuk login ke aplikasi jika diperlukan.

## Troubleshooting

- Jika halaman tidak muncul, pastikan Apache dan MySQL sudah berjalan di XAMPP.
- Periksa error log di XAMPP untuk masalah PHP.
- Pastikan file PHP memiliki ekstensi yang benar dan tidak ada syntax error.

## Kontribusi

Untuk berkontribusi, silakan fork repositori ini dan buat pull request dengan perubahan Anda.

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file LICENSE untuk detail lebih lanjut.