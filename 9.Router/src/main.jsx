import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// router imports
import {  RouterProvider } from 'react-router-dom'
import router from './lib/router'
// components
// import App from './App.jsx'  // unused when using RouterProvider directly



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
