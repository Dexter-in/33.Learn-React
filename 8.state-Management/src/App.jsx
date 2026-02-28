
import Counter from './components/Counter'
import Card from './components/Card'
import CountProvider from './providers/CountProvider'

// Context API: It is a way to pass data through the component tree without having to pass props down manually at every level. It is used to share data that can be considered “global” for a tree of React components, such as the current authenticated user, theme, or preferred language.



function App() {

   

  return  <div>
    
      <Counter  />
      <Card  />
      <Card  />
      <Card  />
      
 
    
  </div>
}

export default App
