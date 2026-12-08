export const QUOTES = [
  {
    id: 1,
    text: 'Kode yang paling mudah di-debug adalah kode yang tidak pernah ditulis terlalu rumit.',
    author: 'Pepatah Programmer',
    category: 'Clean Code',
  },
  {
    id: 2,
    text: 'State di React itu seperti catatan pribadi komponen: kalau berubah, layar otomatis ikut berubah.',
    author: 'Karisma Academy',
    category: 'React Dasar',
  },
  {
    id: 3,
    text: 'Jangan lupa event.preventDefault() saat onSubmit, kalau tidak halamanmu bakal refresh terus!',
    author: 'Mentor React',
    category: 'Tips Form',
  },
  {
    id: 4,
    text: 'Error di console bukan musuh, tapi petunjuk gratis dari browser tentang baris mana yang perlu dicek.',
    author: 'Senior Dev',
    category: 'Debugging',
  },
  {
    id: 5,
    text: 'Selalu pakai key yang unik di .map() supaya React tahu item mana yang berubah atau dihapus.',
    author: 'Karisma Academy',
    category: 'List & Key',
  },
  {
    id: 6,
    text: 'Programmer sejati tidur nyenyak setelah memastikan setInterval punya clearInterval di fungsi cleanup.',
    author: 'Penjaga Memory Leak',
    category: 'useEffect',
  },
  {
    id: 7,
    text: 'Komponen kecil yang rapi jauh lebih mudah dipelihara daripada satu file sepanjang jalan kenangan.',
    author: 'Arsitek UI',
    category: 'Komponen',
  },
  {
    id: 8,
    text: 'Kalau aplikasi terasa aneh saat belajar useEffect, cek dulu array dependensinya: kosong, berisi, atau lupa ditulis?',
    author: 'Mentor React',
    category: 'useEffect',
  },
  {
    id: 9,
    text: 'Immutability itu kunci: buat array baru dengan spread atau .filter(), jangan mutasi langsung dengan .push().',
    author: 'React Docs',
    category: 'State Array',
  },
  {
    id: 10,
    text: 'Lima menit membaca pesan error dengan teliti bisa menghemat dua jam menebak-nebak.',
    author: 'Pengalaman Nyata',
    category: 'Mindset',
  },
  {
    id: 11,
    text: 'Ngoding itu bukan soal hafal semua sintaks, tapi paham alur data dari state menuju tampilan.',
    author: 'Karisma Academy',
    category: 'Mindset',
  },
];

/**
 * Simulasi pengambilan data dari API secara offline dengan jeda ~500ms.
 * Menghindari mengembalikan kutipan yang sama persis dengan previousId.
 */
export async function fetchRandomQuote(previousId = null) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const candidates =
    previousId === null
      ? QUOTES
      : QUOTES.filter((quote) => quote.id !== previousId);

  const pool = candidates.length > 0 ? candidates : QUOTES;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}
