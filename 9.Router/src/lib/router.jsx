import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Posts from "../pages/Posts";
import Details from "../pages/Details";


const router = createBrowserRouter([
  {
    path: '/',
   
    element: <Home />,
  },
  {
    path: '/Posts',
    element: <Posts />,
  },
  {
    path: '/Posts/:id',
    element: <Details />,
  },
])

export default router;