import { useState, useEffect } from 'react'
import axios from 'axios'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

const API = 'http://localhost:5000/api/todos'

function App() {
  const [todos, setTodos] = useState([])

  // ✅ fetchTodos is now ABOVE useEffect
  const fetchTodos = async () => {
    const response = await axios.get(API)
    setTodos(response.data)
  }

  useEffect(() => {
    (async () => {
      await fetchTodos()
    })()
  }, [])

  const addTodo = async (text) => {
    const response = await axios.post(API, { text })
    setTodos([response.data, ...todos])
  }

  const toggleTodo = async (id) => {
    const response = await axios.put(`${API}/${id}`)
    setTodos(todos.map(todo => todo._id === id ? response.data : todo))
  }

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`)
    setTodos(todos.filter(todo => todo._id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-4xl font-bold text-center mb-2 text-white tracking-tight">
          My Todo App
        </h1>
        <p className="text-center text-gray-500 mb-8 text-sm">Built with MERN Stack</p>
        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </div>
    </div>
  )
}

export default App