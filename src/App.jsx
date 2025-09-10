import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { TodoProvider } from './contexts/index'
import TodoForm from './components/TodoForm'
import TodoItem from './components/Todoitem'

function App() {
  const [Todo, setTodo] = useState([])
  const addTodo = (todo)=>{
    setTodo((prev)=>[{id:Date.now(),...todo},...prev])
  }
  const updateTodo = (id,todo)=>{
    setTodo((prev)=>prev.map((eachTodo)=>(eachTodo.id===id ?todo:eachTodo)))
  }
  const deleteTodo = (id)=>{
    setTodo((prev)=>prev.filter((eachTodo)=>(eachTodo.id !== id)))
  }
  const statusTodo = (id)=>{
    setTodo((prev)=>prev.map((eachTodo)=>(eachTodo.id===id ? {...eachTodo,completed: !eachTodo.completed}:eachTodo)))
  }

  //local storage se value lena aur dena aur har page reload par unhe preserve rkhna
  useEffect(()=>{
    const Todo =JSON.parse(localStorage.getItem("Todo"))
    if(Todo && Todo.length>0){
      setTodo(Todo)
    }
  },[])

  useEffect(()=>{
   localStorage.setItem("Todo",JSON.stringify(Todo))
  },[Todo])

  return (
    <TodoProvider value={{Todo,addTodo,updateTodo,deleteTodo,statusTodo}}>
    <div className="bg-[#172842] min-h-screen py-8">
      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
              <div className="mb-4">
                <TodoForm/>
              </div>
              <div className="flex flex-wrap gap-y-3">
                {Todo.map((each)=>(
                  <div key={each.id} className='w-full'>
                    <TodoItem todo={each}/>
                  </div>
                ))}
              </div>
      </div>
    </div>
    </TodoProvider>
  )
}

export default App
