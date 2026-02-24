import BlogList from "./components/BlogList"




export default function App() {
  
  const blogs  = [
    { title: 'My First Blog', author: 'John Doe' },
    { title: 'React Hooks', author: 'Jane Smith' },
    { title: 'JavaScript Tips', author: 'Alice Johnson' },
    { title: 'My First Blog', author: 'John Doe' },
    { title: 'React Hooks', author: 'Jane Smith'},
  ]
     
  return <div>

    <h1>Blog List</h1>
    <hr />
    {blogs.map(blog =>  <BlogList title={blog.title} author={blog.author}/> )}
  </div>
}