
import { useState } from 'react';

export default function App() {
   const increment = () => {
    setCount(count + 1)

    console.log(count)
   };
   
    const decrement = () => {
    setCount(count - 1)

    console.log(count)
   };


   const [count, setCount] = useState(0);

  return <div>
      
      <h1>{count}</h1>
      <button onClick={increment}>Increment</button>  
      <button onClick={decrement}>Decrement</button>
      
  </div>
}

