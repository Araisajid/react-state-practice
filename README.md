# Panduan Mentor — Praktik State, Events & Tampilan Dinamis di React

Template proyek React (Vite + JavaScript/JSX + Plain CSS) ini disusun sebagai pendamping sesi mentoring berdasarkan slide **Mengelola State, Events, dan Tampilan Dinamis di React** (Karisma Academy).

---

## Cara Menjalankan Proyek

Masuk ke folder proyek lalu jalankan perintah berikut:

```bash
npm install
npm run dev
```

> **Catatan untuk Windows PowerShell:**
> Jika perintah `npm` ditolak dengan pesan `npm.ps1 cannot be loaded because running scripts is disabled on this system`, gunakan `npm.cmd`:
> ```powershell
> npm.cmd install
> npm.cmd run dev
> ```

Perintah lain yang tersedia:
- `npm run lint` (atau `npm.cmd run lint`) — mengecek kualitas kode dengan `oxlint`
- `npm run build` (atau `npm.cmd run build`) — membuat bundle produksi di folder `dist/`

---

## Alur Mentoring yang Disarankan

Di aplikasi web ini, setiap modul dilengkapi tombol pengalih **Mode Latihan** dan **Target Hasil (Solusi)**:

1. **Tunjukkan Target Hasil dulu:** Klik **Target Hasil (Solusi)** pada modul yang sedang dibahas agar siswa punya gambaran nyata perilaku UI yang diharapkan.
2. **Pindah ke Mode Latihan:** Klik **Mode Latihan** (saat berpindah modul, mode otomatis kembali ke Latihan agar solusi modul berikutnya tidak langsung terlihat).
3. **Live-Coding di `src/exercises/`:** Buka file latihan yang tertera di header (mis. `src/exercises/01-Counter.jsx`), lalu kerjakan langkah `// TODO` secara berurutan bersama siswa.
4. **Bandingkan dengan Referensi Mentor:** Semua jawaban lengkap ada di folder `src/solutions/` jika perlu memeriksa sintaks atau membandingkan solusi.

---

## Pemetaan Modul ke Slide PDF

| No | Modul | Slide PDF | File Latihan (Siswa) | File Solusi (Mentor) |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Counter Sederhana | Slide 6–12 | `src/exercises/01-Counter.jsx` | `src/solutions/01-Counter.solution.jsx` |
| 02 | Form & Controlled Component | Slide 13–15 | `src/exercises/02-SimpleForm.jsx` | `src/solutions/02-SimpleForm.solution.jsx` |
| 03 | Conditional Rendering (`? :` & `&&`) | Slide 17–19 | `src/exercises/03-ConditionalRendering.jsx` | `src/solutions/03-ConditionalRendering.solution.jsx` |
| 04 | Daftar (List) & Prop `key` | Slide 20–21 | `src/exercises/04-FruitList.jsx` | `src/solutions/04-FruitList.solution.jsx` |
| 05 | `useEffect`, Dependency & Cleanup | Slide 23–27 | `src/exercises/05-EffectAndCleanup.jsx` | `src/solutions/05-EffectAndCleanup.solution.jsx` |
| 06 | Hands On: Ambil Kutipan (Mount & Klik) | Slide 28 | `src/exercises/06-HandsOnQuotes.jsx` | `src/solutions/06-HandsOnQuotes.solution.jsx` |
| 07 | Tugas: Aplikasi To-Do List Sederhana | Slide 29 | `src/exercises/07-TodoTugas.jsx` | `src/solutions/07-TodoTugas.solution.jsx` |

> **Catatan Modul 06:** Sumber data kutipan menggunakan helper lokal `src/data/mockQuotes.js` dengan jeda simulasi 500ms sehingga aman dijalankan **100% offline** saat kelas/mentoring berlangsung.

---

## Catatan Penting & Jebakan Pemula (Untuk Mentor)

1. **Mengapa `console.log` di `useEffect` muncul 2 kali?**
   Di `src/main.jsx`, `<App />` dibungkus oleh `<StrictMode>`. Dalam mode development, React sengaja menjalankan mount → cleanup → mount ulang untuk menguji apakah efek samping sudah bersih. Ini sangat bagus dipakai di **Modul 05 (Bagian B: Cleanup Function)** untuk membuktikan bahwa `clearInterval` benar-benar menghentikan timer lama.
2. **Jangan mengubah state secara langsung (mutasi):**
   - Salah: `count = count + 1` atau `todos.push(itemBaru)`
   - Benar: selalu gunakan fungsi setter (`setCount`, `setTodos`) dan buat array baru memakai spread `[...todos, itemBaru]` atau `.filter(...)`.
3. **Wajib `event.preventDefault()` pada `onSubmit`:**
   Di **Modul 02** dan **Modul 07**, jika `event.preventDefault()` lupa dipanggil saat form di-submit, browser akan me-refresh seluruh halaman dan semua state akan hilang.
4. **Mengapa `key` harus unik (bukan indeks array)?**
   Di **Modul 04** dan **Modul 07**, React memakai `key` untuk melacak item saat ada penambahan atau penghapusan. Memakai `index` berisiko memunculkan bug tampilan saat item di tengah/awal daftar dihapus.
5. **Mengapa tombol selain submit memakai `type="button"`?**
   Di dalam `<form>`, tombol tanpa atribut `type` secara default dianggap `type="submit"`. Biasakan menuliskan `type="button"` untuk tombol biasa agar tidak memicu submit secara tidak sengaja.
