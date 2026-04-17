# 0xKAF — Portfolio V3 · Japanese Minimalist

> Personal portfolio of **Kasirun Sitorus** (Kasirun Alfauzi BM Sitorus)  
> Full Stack Developer · PHP Specialist · Makassar, Indonesia 🇮🇩

---

## 🎨 Tema Desain

**Japanese Minimalist / Wabi-Sabi** — terinspirasi dari estetika Jepang yang menghargai kesederhanaan, ruang kosong (ma/間), dan keindahan yang tidak sempurna. Menggunakan palet **krem hangat** dengan aksen **terra cotta** dan tipografi serif elegan bergaya Noto Serif JP + Shippori Mincho.

---

## 🖥️ Preview

![Theme](https://img.shields.io/badge/Theme-Japanese%20Minimalist-c2410c?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📁 Struktur File

```
portfolio-v3/
├── index.html     ← Struktur & konten halaman
├── style.css      ← Styling & animasi
├── script.js      ← Interaktivitas & logika JS
├── README.md      ← Dokumentasi ini
└── LICENSE        ← Lisensi MIT
```

---

## ✨ Fitur

- **Side Rails** — teks vertikal di kiri-kanan layar seperti desain majalah Jepang
- **Karakter Kanji** — label section menggunakan karakter Jepang (について, スキル, 作品, dll)
- **Hero Nama Dual Language** — nama dalam huruf Katakana + Roman bersamaan
- **Lingkaran Animasi** — elemen dekoratif geometris yang berputar di hero section
- **Marquee Tech Stack** — teks berjalan dengan separator `〜` ala Jepang
- **Skill Row Layout** — tampilan skill bergaya spreadsheet yang elegan
- **Work Cards** — kartu proyek dengan underline accent yang muncul saat hover
- **Cursor Minimal** — titik kecil terra cotta dengan efek ring saat hover
- **Active Nav Highlight** — highlight navigasi mengikuti section yang sedang dilihat
- **Scroll Reveal** — animasi muncul halus saat scroll
- **Fully Responsive** — tampil rapi di semua ukuran layar
- **Zero Dependencies** — murni HTML, CSS, dan Vanilla JavaScript

---

## 🆚 Perbandingan Semua Versi

| | **V1 — Dark Cyber** | **V2 — Editorial Brutalist** | **V3 — Japanese Minimalist** |
|---|---|---|---|
| Background | Hitam `#0a0a0f` | Krem `#f2ede4` | Putih hangat `#faf9f7` |
| Aksen | Teal `#00e5c3` | Merah `#d4351c` | Terra cotta `#c2410c` |
| Font | Syne + DM Mono | Bebas Neue + IBM Plex | Noto Serif JP + JetBrains Mono |
| Layout | Scroll modern | Grid majalah berkotak | Minimalis banyak whitespace |
| Cursor | Dot + ring glow | Segitiga merah | Titik kecil + ring tipis |
| Elemen unik | Grid background + glow | Running ticker news | Side rails + kanji labels |
| Vibes | Hacker / dark | Desainer / bold | Artisan / elegan / tenang |

---

## 🚀 Cara Pakai

### 1. Clone repo

```bash
git clone https://github.com/AdanaTatuyaHatsumi/portfolio-v3.git
cd portfolio-v3
```

### 2. Buka di browser

Langsung buka `index.html` di browser, tidak perlu server.

```bash
# Opsional: live server Python
python -m http.server 8000
```

### 3. Kustomisasi

Edit bagian ini di `index.html`:

| Bagian | Section |
|--------|---------|
| Nama + kanji | `#hero` |
| Bio | `#about` |
| Skill & progress | `#skills` |
| Proyek | `#works` |
| Pendidikan | `#education` |
| Social | `#contact` |

Untuk mengubah palet warna, edit CSS variables di `style.css`:

```css
:root {
  --bg:      #faf9f7;   /* Background utama (putih hangat) */
  --accent:  #c2410c;   /* Terra cotta — warna aksen utama */
  --ink:     #1c1917;   /* Teks utama    */
  --muted:   #a8a29e;   /* Teks sekunder */
  --border:  #e7e5e4;   /* Garis pembatas */
}
```

---

## 🌐 Deploy ke GitHub Pages

1. Push repo ke GitHub
2. Buka **Settings → Pages**
3. Set source ke branch `main`, folder `/ (root)`
4. Akses di `https://username.github.io/portfolio-v3`

---

## 📬 Kontak

| Platform | Link |
|----------|------|
| GitHub | [AdanaTatuyaHatsumi](https://github.com/AdanaTatuyaHatsumi) |
| LinkedIn | [kasirunsitorus15](https://id.linkedin.com/in/kasirunsitorus15) |
| Instagram | [@kasirun.sitorus](https://www.instagram.com/kasirun.sitorus/) |
| Facebook | [kasirun.sitorus](https://www.facebook.com/kasirun.sitorus/) |

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah **MIT License** — lihat file [LICENSE](LICENSE) untuk detail lengkap.

---

<p align="center">
  <em>間 (Ma) — the Japanese concept of negative space.</em><br/>
  Crafted with ♥ by <strong>Kasirun Sitorus</strong> · 0xKAF
</p>
