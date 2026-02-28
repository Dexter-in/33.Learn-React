import { useState } from "react"
import CountContext from "../context/countContext"


 export default function CountProvider({children}) {

     const [count, setCount] = useState(0)
  return (
    <div>
        <CountContext.Provider value={{count, setCount}}>  {children} </CountContext.Provider>
      
    </div>
  )
}

