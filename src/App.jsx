import { useState } from 'react'
import './App.css'
import Paths from './Routes/Paths'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Paths />
  )
}

export default App
