import ToDoItem from './ToDoItem';

function ToDoList({ tasks, removeTask }) {
  // Группировка: объект {category: [tasks]}
  const groupedTasks = tasks.reduce((acc, task) => {
    if (!acc[task.category]) {
      acc[task.category] = [];
    }
    acc[task.category].push(task);
    return acc;
  }, {});

  return (
    <div>
      {Object.keys(groupedTasks).map(category => (
        <div key={category} className="category-section">
          <h2>{category}</h2>
          <ul>
            {groupedTasks[category].map(task => (
              <ToDoItem key={task.id} task={task} removeTask={removeTask} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ToDoList;