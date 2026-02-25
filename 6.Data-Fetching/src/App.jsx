import React, { use, useRef, useState } from 'react'

export default function App() {
     const  userref = useRef()
     const [fact, setFact] = useState()
     const [loading, setLoading] = useState(false)


     const getFact = async () => {
        
          const number = userref.current.value
          setLoading(true)
          const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${number}`)
          const text = await response.text()
          setFact(text)
          setLoading(false) 
     }

   if(loading) {
     return <h1>Loading...</h1>
   }

  return (
    <div>

      <input ref={userref} type="number" placeholder='Enter the number' /><br />
      <button onClick={getFact}>Submit</button>
       <p>{fact}</p>
    </div>
  )
}

