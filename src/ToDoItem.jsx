import React from 'react'; // Импортируем React — необходим для JSX

// Функциональный компонент ToDoItem
// Принимает props: task (объект задачи) и removeTask (функция удаления)
function ToDoItem({ task, removeTask }) {

  // Проверка: если task = null или undefined, компонент не рендерится
  // Это защищает от ошибок, если случайно придёт пустой объект
  if (!task) return null;

  // Деструктуризация объекта task
  // Теперь можно использовать id, text и category напрямую
  const { id, text, category } = task;

  // Безопасные значения
  // Если text или category отсутствуют, подставляем значения по умолчанию
  const safeText = text || 'Без названия';       // текст задачи
  const safeCategory = category || 'Без категории'; // категория задачи

  // JSX разметка компонента
  return (
    <li className="todo-item"> {/* Каждый элемент списка — отдельная задача */}
      
      {/* Отображаем категорию в квадратных скобках */}
      <span className="task-category">[{safeCategory}]</span>{' '}
      
      {/* Отображаем текст задачи */}
      <span className="task-text">{safeText}</span>

      {/* Кнопка удаления */}
      <button
        className="remove-button"
        onClick={() => removeTask(id)}  // При клике вызываем функцию удаления с id задачи
        disabled={id === undefined}    // Если нет id — кнопка неактивна, чтобы не было ошибки
      >
        Удалить
      </button>
    </li>
  );
}

// Экспорт компонента для использования в других файлах, например, ToDoList.jsx
export default ToDoItem;
