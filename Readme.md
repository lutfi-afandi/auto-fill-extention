# Auto Fill Dummy Data Extension 🚀

**Auto Fill Dummy Data** adalah ekstensi Google Chrome yang dirancang untuk membantu developer dan QA engineer mengisi formulir web dengan data acak secara instan. Tidak perlu lagi mengetik "asdf" atau "test" berulang kali saat testing!

---

## ✨ Fitur Unggulan

- 📝 **Input Lengkap:** Mendukung Text, Email, Number, Password, Tel, URL.
- 🎨 **Modern Input:** Mendukung pengisian warna (`color`) dan slider (`range`).
- 🔘 **Selection & Check:** Memilih Radio, Checkbox, dan Dropdown (`select`) secara cerdas.
- ⚡ **Framework Ready:** Kompatibel dengan situs berbasis **React, Vue, dan Angular** (memicu event `input` & `change`).
- 🖱️ **Context Menu:** Klik kanan di mana saja untuk mengisi form tanpa membuka popup.
- 🛡️ **Safe Fill:** Tidak menimpa kolom yang sudah ada isinya secara manual.

---

## 🛠️ Cara Instalasi

Karena ekstensi ini bersifat _custom_, kamu bisa memasangnya lewat mode pengembang:

1. **Download/Clone** repository ini.
2. Buka Chrome dan akses ke `chrome://extensions/`.
3. Aktifkan **Developer Mode** (tombol toggle di pojok kanan atas).
4. Klik **Load Unpacked**.
5. Pilih folder tempat kamu menyimpan file project ini.
6. Selesai! Ekstensi akan muncul di daftar bar navigasi kamu.

---

## 🚀 Cara Penggunaan

Ada dua metode praktis:

1. **Lewat Klik Kanan:** Klik kanan pada bagian mana saja di halaman web, lalu pilih menu **"Isi Form Otomatis"**.
2. **Lewat Popup:** Klik ikon ekstensi di toolbar Chrome, lalu klik tombol **"Fill Form"**.

---

## 📂 Struktur Project

```text
.
├── manifest.json      # Konfigurasi ekstensi
├── background.js      # Logika menu klik kanan (Context Menu)
├── content.js         # Script utama yang berjalan di halaman web
├── popup.html         # Tampilan popup kecil
├── popup.js           # Trigger tombol fill dari popup
└── README.md          # Dokumentasi ini
```
