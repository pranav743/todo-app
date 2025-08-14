import './App.css'
import LoginForm from './components/LoginForm/LoginForm'
import Todos from './components/Todos/Todos'

function App() {
  
  return (
    <>
      {localStorage.getItem("sessionUser") ? <Todos/> : <LoginForm/>}
    </>
  )
}

export default App
