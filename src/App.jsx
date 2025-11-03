import './App.css'
import { useState } from 'react'
import Login from './Login/Login'
import Registration from './Registration/Registration'

export default function App(){
  const [view, setView] = useState('login')
  return (
    view === 'login'
      ? <Login setView={setView} />
      : <Registration setView={setView} />
  )
}
