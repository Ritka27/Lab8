import { useState } from 'react';

const categories = ['Работа', 'Личное', 'Хобби'];  // Фиксированные категории

function AddTaskForm({ addTask }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState(categories[0]);  // По умолчанию "Работа"

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text, category);
      setText('');
      setCategory(categories[0]);  // Сброс на первую
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите задачу..."
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <button type="submit">Добавить</button>
    </form>
  );
}

export default AddTaskForm;