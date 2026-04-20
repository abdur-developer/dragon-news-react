import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import CenterLayout from './components/CenterLayout.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "",
        element: <Navigate to="/category/01"/>
      },{
        path: "/category/:id",
        loader: ({params}) => fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`),
        element: <CenterLayout/>
      }
    ]
  },
  {
    path: "/login",
    element: <h1>Login</h1>
  },
  {
    path: "/register",
    element: <h1>Register</h1>
  },
  {
    path: "*",
    element: <h1 className='text-red-500 text-center mt-10 text-8xl font-bold'>Error</h1>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
