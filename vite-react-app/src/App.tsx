import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='greeting'> Hello</h1>
      <p className='green'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, molestiae.</p>
    </>
  )
}

export default App
