import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Qr from './Components/Qr'
import Fetch from './Components/Fetch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Qr/>
    {/* <Fetch/> */}
     
    </>
  )
}

export default App
