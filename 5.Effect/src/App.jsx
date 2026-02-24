import { use, useEffect, useState } from 'react'




function App() {

  const data = {
    kerala: "thiruvananthapuram",
    karnataka: "bangalore",
    Tamilnadu: "chennai"
  }


  const [selectedState, setSelectedState] = useState("Kerala")
  const [selectCapital, setSelectCapital] = useState("thiruvananthapuram")
    
   const setChanged = (e) => {
    setSelectedState(e.target.value)
   
   }

    useEffect(() => {
       setSelectCapital(data[selectedState])
    }, [selectedState])

return ( 
  <div>
    <select onChange={setChanged}>
      <option value="Kerala">Kerala</option>
      <option value="karnataka">karnataka</option>
       <option value="Tamilnadu">Tamilnadu</option>
    </select>
     <p>Selected state is :{selectedState}</p>
      <p>Capital is : {selectCapital}</p>
  </div>
)

}

export default App
