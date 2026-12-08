// Referensi PDF: Slide 20–21 (Merender Daftar dari Array dengan .map() & Pentingnya Prop key)
// TODO 1: Import { useState } dari 'react'

const initialFruits = [
  { id: 1, name: 'Apel' },
  { id: 2, name: 'Mangga' },
  { id: 3, name: 'Jeruk' },
];

const extraFruitNames = ['Pisang', 'Anggur', 'Semangka', 'Melon', 'Stroberi'];

function FruitList() {
  // TODO 1: Simpan initialFruits ke dalam state menggunakan useState
  // const [fruits, setFruits] = useState(initialFruits);
  const fruits = initialFruits;

  // TODO 3 (Bonus): Buat fungsi handleAddFruit untuk menambah buah secara immutable
  // Tips: Jangan pakai fruits.push(...), gunakan spread operator [...fruits, newFruit]
  const handleAddFruit = () => {
    const nextName = extraFruitNames[(fruits.length - initialFruits.length) % extraFruitNames.length];
    const _newFruit = { id: Date.now(), name: nextName };
    // Panggil setFruits([...fruits, _newFruit]);
  };

  return (
    <div className="demo-card">
      <div className="card-row">
        <div>
          <h3>Merender Daftar Buah</h3>
          <p className="helper-text">
            Gunakan <code>.map()</code> dan prop <code>key={'{fruit.id}'}</code> yang unik.
          </p>
        </div>

        {/* TODO 3 (Bonus): Hubungkan onClick={handleAddFruit} */}
        <button type="button" className="btn btn-primary" onClick={handleAddFruit}>
          + Tambah Buah Acak
        </button>
      </div>

      {/* TODO 2: Ganti daftar statis di bawah dengan fruits.map() */}
      {/* Contoh:
        <ul className="fruit-list">
          {fruits.map((fruit) => (
            <li key={fruit.id} className="fruit-item">
              <span>{fruit.name}</span>
              <span className="pill">id: {fruit.id}</span>
            </li>
          ))}
        </ul>
      */}
      <ul className="fruit-list">
        <li className="fruit-item">
          <span>(Belum memakai .map() — coba render {fruits.length} buah di sini)</span>
        </li>
      </ul>
    </div>
  );
}

export default FruitList;
