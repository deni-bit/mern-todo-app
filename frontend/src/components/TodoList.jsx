function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-600">
        <p className="text-5xl mb-4">📝</p>
        <p className="text-lg">No todos yet. Add one above!</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {todos.map(todo => (
        <li
          key={todo._id}
          className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 group hover:border-gray-600 transition-colors"
        >
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={() => onToggle(todo._id)}
              className="text-xl shrink-0"
            >
              {todo.completed ? '✅' : '⬜'}
            </button>
            <span
              onClick={() => onToggle(todo._id)}
              className={`cursor-pointer text-base ${
                todo.completed
                  ? 'line-through text-gray-600'
                  : 'text-gray-100'
              }`}
            >
              {todo.text}
            </span>
          </div>
          <button
            onClick={() => onDelete(todo._id)}
            className="text-gray-700 hover:text-red-500 transition-colors ml-4 text-lg opacity-0 group-hover:opacity-100"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
