import { useEffect, useState } from "react"
import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"

function App() {
  const [todos,setTodos]  = useState([])
  const [selectedTab,setSelectedTab] = useState('Open')

  function handleAddTodo(newTodo){
    const newTodoList = [...todos,{input:newTodo,complete:false}]
    setTodos(newTodoList)
    handleSaveTodo(newTodoList)
  }
  function handleEditTodo(index){
    let newTodoList = [...todos]
    let completeTodo = todos[index]
    completeTodo['complete'] = true
    newTodoList[index] = completeTodo
    setTodos(newTodoList)
    handleSaveTodo(newTodoList)
  }
  function handleDeleteTodo(index){
    let newTodoList = todos.filter((val,valIndex)=>{return valIndex !== index})
    setTodos(newTodoList)
    handleSaveTodo(newTodoList)
  }
  function handleSaveTodo(currentTodos){
    localStorage.setItem("todo-app",JSON.stringify({ todos : currentTodos }))
  }
  useEffect(()=>{
    if(!localStorage || !localStorage.getItem("todo-app")) {return}
    try {
      let db = JSON.parse(localStorage.getItem("todo-app"))
      setTodos(Array.isArray(db.todos) ? db.todos : [])
    } catch  {
      setTodos('')
    }
  },[])
  return(
    <>
      <Header todos = {todos} />
      <Tabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} todos = {todos}  />
      <TodoList selectedTab={selectedTab} handleEditTodo={handleEditTodo} handleDeleteTodo={handleDeleteTodo}  todos = {todos}  />
      <TodoInput handleAddTodo = {handleAddTodo} />
    </>
  )
}

export default App
