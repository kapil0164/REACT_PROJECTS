import './App.css'
import Todos from './components/Todos'
import AddTodo from './components/AddTodo'

function App() {

  return (
    <>
    <h1>Simple TODO App by using Redux Toolkit</h1>
    <AddTodo />
    <Todos />
    </>
  )
}

export default App
