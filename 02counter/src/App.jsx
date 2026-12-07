import { useState } from 'react'
import './App.css'

function App() {
  
  let [counter , updCounter] = useState(5)

  function incVal() {
    if (counter < 20) {
          console.log("Value increased" , counter + 1)

    updCounter(counter + 1)
    }
    else{
      console.log("Counter value can be between 0 - 20 '/n' Current Value : " , counter);
      
    }

  }

  function decVal() {
    if (counter > 0) {
      
    console.log("Value decreased" , counter - 1)

    updCounter(counter - 1)
    }else{
      console.log("Counter value can be between 0 - 20 " , " Current Value : " , counter);
    }
  }

  return (
    <>

      <h2>Counter value : {counter}</h2>
      <button
      onClick={incVal}
      >Increase value</button>
      <br />
      <button 
      onClick={decVal}
      >decrease value</button>
    </>
  )
}

export default App
