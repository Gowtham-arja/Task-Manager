import { useEffect, useState } from 'react'
import { TodoProvider } from '../contexts/todocontext.js'
import Form from '../components/Form.jsx'
import TodoItems from '../components/TodoItems.jsx'

function App() {
    const [todos, setTodos] = useState([])

  const addTodo = (todo) => { 
    setTodos((prev) => [...prev , {id: Date.now() , ...todo}])
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const editTodo = (id,todo) => {
    setTodos((prev) => prev.map( (currTodo) => currTodo.id === id ? todo : currTodo))
  }

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((currTodo) => currTodo.id === id ? {...currTodo, done: !currTodo.done} : currTodo))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todosKey"))
    if(todos && todos.length > 0){
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todosKey" ,JSON.stringify(todos))
  }, [todos])
  
  return (

    <TodoProvider value={{todos, addTodo, deleteTodo, editTodo, toggleTodo}}>
       
     <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-3xl font-bold text-center mb-8 mt-3">Manage Your Todos</h1>
                    <div className="mb-4">
                        <Form /> 
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((currTodo) => (
                          <div key = {currTodo.id}className='w-full'>
                            <TodoItems todo = {currTodo}/>
                          </div>
                        ))}
                    </div>
                </div>
            </div>

    </TodoProvider>
    
  )

}

export default App
