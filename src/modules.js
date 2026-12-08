import CounterExercise from './exercises/01-Counter';
import SimpleFormExercise from './exercises/02-SimpleForm';
import ConditionalRenderingExercise from './exercises/03-ConditionalRendering';
import FruitListExercise from './exercises/04-FruitList';
import EffectAndCleanupExercise from './exercises/05-EffectAndCleanup';
import HandsOnQuotesExercise from './exercises/06-HandsOnQuotes';
import TodoTugasExercise from './exercises/07-TodoTugas';

import CounterSolution from './solutions/01-Counter.solution';
import SimpleFormSolution from './solutions/02-SimpleForm.solution';
import ConditionalRenderingSolution from './solutions/03-ConditionalRendering.solution';
import FruitListSolution from './solutions/04-FruitList.solution';
import EffectAndCleanupSolution from './solutions/05-EffectAndCleanup.solution';
import HandsOnQuotesSolution from './solutions/06-HandsOnQuotes.solution';
import TodoTugasSolution from './solutions/07-TodoTugas.solution';

export const MODULES = [
  {
    id: 'counter',
    number: '01',
    bab: 'Bab 1–2: State & Events',
    title: 'Counter Sederhana',
    slides: 'Slide 6–12',
    filePath: 'src/exercises/01-Counter.jsx',
    solutionPath: 'src/solutions/01-Counter.solution.jsx',
    goals: [
      'Menyimpan angka di state menggunakan useState(0).',
      'Membuat fungsi event handler (handleIncrement, handleDecrement, handleReset).',
      'Menghubungkan tombol dengan event onClick (camelCase).',
    ],
    ExerciseComponent: CounterExercise,
    SolutionComponent: CounterSolution,
  },
  {
    id: 'simple-form',
    number: '02',
    bab: 'Bab 2: Interaksi Pengguna',
    title: 'Form & Controlled Component',
    slides: 'Slide 13–15',
    filePath: 'src/exercises/02-SimpleForm.jsx',
    solutionPath: 'src/solutions/02-SimpleForm.solution.jsx',
    goals: [
      'Menjadikan state sebagai single source of truth bagi input (value={name}).',
      'Memperbarui state secara real-time melalui event onChange.',
      'Mencegah halaman refresh dengan event.preventDefault() di onSubmit.',
    ],
    ExerciseComponent: SimpleFormExercise,
    SolutionComponent: SimpleFormSolution,
  },
  {
    id: 'conditional-rendering',
    number: '03',
    bab: 'Bab 3: Tampilan Dinamis',
    title: 'Conditional Rendering (? : & &&)',
    slides: 'Slide 17–19',
    filePath: 'src/exercises/03-ConditionalRendering.jsx',
    solutionPath: 'src/solutions/03-ConditionalRendering.solution.jsx',
    goals: [
      'Memakai operator ternary (kondisi ? <A /> : <B />) untuk tombol Login/Logout.',
      'Memakai operator logika (kondisi && <JSX />) untuk notifikasi pesan baru.',
    ],
    ExerciseComponent: ConditionalRenderingExercise,
    SolutionComponent: ConditionalRenderingSolution,
  },
  {
    id: 'fruit-list',
    number: '04',
    bab: 'Bab 3: Tampilan Dinamis',
    title: 'Daftar (List) & Prop key',
    slides: 'Slide 20–21',
    filePath: 'src/exercises/04-FruitList.jsx',
    solutionPath: 'src/solutions/04-FruitList.solution.jsx',
    goals: [
      'Menyimpan array objek buah di dalam state.',
      'Mengubah array menjadi elemen JSX menggunakan metode .map().',
      'Memberikan prop key unik (fruit.id) dan menambah data secara immutable.',
    ],
    ExerciseComponent: FruitListExercise,
    SolutionComponent: FruitListSolution,
  },
  {
    id: 'effect-cleanup',
    number: '05',
    bab: 'Bab 4: Side Effects',
    title: 'useEffect, Dependency & Cleanup',
    slides: 'Slide 23–27',
    filePath: 'src/exercises/05-EffectAndCleanup.jsx',
    solutionPath: 'src/solutions/05-EffectAndCleanup.solution.jsx',
    goals: [
      'Memahami perbedaan array dependensi kosong [] dan [count].',
      'Mengubah document.title sebagai contoh side effect ke luar komponen.',
      'Membersihkan setInterval memakai fungsi return (cleanup) saat komponen unmount.',
    ],
    ExerciseComponent: EffectAndCleanupExercise,
    SolutionComponent: EffectAndCleanupSolution,
  },
  {
    id: 'hands-on-quotes',
    number: '06',
    bab: 'Hands On',
    title: 'Ambil Kutipan (Mount & Klik)',
    slides: 'Slide 28',
    filePath: 'src/exercises/06-HandsOnQuotes.jsx',
    solutionPath: 'src/solutions/06-HandsOnQuotes.solution.jsx',
    goals: [
      'Mengimplementasikan useState untuk menyimpan data kutipan & status loading.',
      'Menggunakan useEffect untuk memuat data pertama kali saat komponen tampil.',
      'Menangani event onClick untuk memanggil ulang fungsi pengambilan data.',
    ],
    ExerciseComponent: HandsOnQuotesExercise,
    SolutionComponent: HandsOnQuotesSolution,
  },
  {
    id: 'todo-tugas',
    number: '07',
    bab: 'Tugas',
    title: 'Aplikasi To-Do List Sederhana',
    slides: 'Slide 29',
    filePath: 'src/exercises/07-TodoTugas.jsx',
    solutionPath: 'src/solutions/07-TodoTugas.solution.jsx',
    goals: [
      'Menggabungkan dua state: todos ([]) dan inputValue (\'\').',
      'Mengelola form onSubmit, input onChange, dan tombol Hapus dengan .filter().',
      'Menampilkan pesan "Tidak ada tugas." saat todos.length === 0.',
    ],
    ExerciseComponent: TodoTugasExercise,
    SolutionComponent: TodoTugasSolution,
  },
];
