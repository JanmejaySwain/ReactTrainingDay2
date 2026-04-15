import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Dashboard from './components/Dashboard.jsx'
import CounterApp from './components/CounterApp.jsx'
import SearchBar from './components/SearchBar.jsx'
import SecretMessage from './components/SecretMessage.jsx'
import TodoList from './components/ToDoList.jsx'
import AutoFocusForm from './components/AutoFocusForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* first task Dashboard.jsx that renders three UserProfile components */}
    <Dashboard/>
    {/* second task  Build a Counter App. Add three buttons: "Increment", "Decrement", and "Reset". */}
    <CounterApp/>
    {/* third task search bar and preview of upper case */}
    <SearchBar/>

    {/* Fourth task secretmessage conditional rendering */}
    <SecretMessage/>
      {/* fifth task Todo exercise for using map in react */}
    <TodoList/>
    {/* sixth task auto focous form */}
    <AutoFocusForm/>
  </StrictMode>,
)
