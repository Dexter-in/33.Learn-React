// import { useEffect } from "react";
// import { useState } from "react"


// export default function App() {
   
//   const [data, setPosts] = useState([])

//   const loadPosts = async () => {
//     const response = await fetch(`https://jsonplaceholder.typicode.com/todos`)
//     const data = await response.json()
//     setPosts(data)
//   };

//   useEffect(() => {
//     loadPosts()
//   }, [])



//   return <div>
//       <button onClick={loadPosts} >Click me</button>
//        {data.map((post) => <h1>{post.title}</h1> )}
//   </div>

  
// }




import { useEffect } from "react";
import { useState } from "react"
import Post from "./components/Post";


export default function App() {
   
  const [posts, setPosts] = useState([])
  const [loading , setLoading] = useState(true)


  const loadPosts = async () => {
    
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos`)
    const data = await response.json()
    setPosts(data)
    setLoading(false)
  };

  useEffect(() => {
    loadPosts()
  }, [])

  if(loading) return <h1>Loading...</h1>


  return <div>

    {posts.map((post) => <Post key = {post.id} title={post.title} body={post.body}/> )}
    
      
  </div>

  
}


