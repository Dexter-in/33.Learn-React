
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Posts() {
 
 // start with an array so we can call .map without crashing
 const [posts, setPosts] = useState([])


 const  fetchPosts =  async () => {
       const res = await fetch('https://jsonplaceholder.typicode.com/posts')
       const data = await res.json()
       setPosts(data)
 }

 useEffect(() => {
   fetchPosts()
 }, [])

  return (
    <div>
      <h1>Posts</h1>
      <Link to="/">Home</Link>
      <hr />
      
      {/* show a message while loading */}
      {posts.length === 0 ? (
        <p>Loading posts…</p>
      ) : (
        <ol>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`${post.id}/`}>{post.title}</Link>
            </li>
          ))}
        </ol>
      )}
      
    </div>
  )
}

export default Posts
