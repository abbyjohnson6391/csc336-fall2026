import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

//this is the front end

function App() {
  const [count, setCount] = useState(0)

  async function buttonClick(e){
    let response = await fetch("/fetch")
    let c = await response.json()
    setCount(c+1); 
  }

  return (
    <>
    
      <ul>
        <li>potato</li>
      </ul>
    </>
  )
}

export default App
