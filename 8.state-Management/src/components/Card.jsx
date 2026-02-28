import useCount from "../hooks/useCount";



export default function Card() {
  
   const {count} =useCount();
   
  
    return (
    <div>
        <h1>Card</h1>
        <hr />
        <p>Current Count is:{count}</p>
      
    </div>
  )
}


