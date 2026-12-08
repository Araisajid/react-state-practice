import { useState } from 'react';

const initialFruits = [
  { id: 1, name: 'Apel' },
  { id: 2, name: 'Mangga' },
  { id: 3, name: 'Jeruk' },
];

const extraFruitNames = ['Pisang', 'Anggur', 'Semangka', 'Melon', 'Stroberi'];

function FruitListSolution() {
  const [fruits, setFruits] = useState(initialFruits);

  const handleAddFruit = () => {
    const nextName =
      extraFruitNames[(fruits.length - initialFruits.length) % extraFruitNames.length];
    const newFruit = { id: Date.now(), name: nextName };
    setFruits((prevFruits) => [...prevFruits, newFruit]);
  };

  const handleReset = () => {
    setFruits(initialFruits);
  };

  return (
    <div className="demo-card">
      <div className="card-row">
        <div>
          <h3>Merender Daftar Buah</h3>
          <p className="helper-text">
            Menggunakan <code>.map()</code> dan prop <code>key={'{fruit.id}'}</code> yang unik.
          </p>
        </div>

        <div className="btn-group">
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="btn btn-primary" onClick={handleAddFruit}>
            + Tambah Buah Acak
          </button>
        </div>
      </div>

      <ul className="fruit-list">
        {fruits.map((fruit) => (
          <li key={fruit.id} className="fruit-item">
            <span>{fruit.name}</span>
            <span className="pill">id: {fruit.id}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FruitListSolution;
