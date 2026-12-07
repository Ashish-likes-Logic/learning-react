import { useState } from 'react'
import Card from './components/Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-blue-400 text-blue-950 p-5 rounded-xl'>Tailwind TESTING</h1>
      <br />
      <br />
     <Card title = "Nila billa" price = "0.99" context = "Ek jadui billa jiske pass hai ek chamatkari jeb" />
</>
  )
}

export default App
