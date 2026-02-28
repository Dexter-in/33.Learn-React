
import { useState } from 'react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

function Details() {

    const [posts, setPost] = useState()

    const { id } = useParams()

     
    const fetchPost =  async () => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        const data = await res.json()
        setPost(data)
  }

  useEffect(() => {
    fetchPost()
  }, [])


    if (!posts) {
        return <p>Loading post details…</p>
    }  


  return (

    <div>
      <h1>Post Details</h1>
      <hr />
      <Link to="/Posts">Back</Link>
      <hr />
        <h2>{posts.title}</h2>
        <p>{posts.body}</p>
    </div>
  )
}

export default Details
