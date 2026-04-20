import { Outlet } from 'react-router-dom'
import './App.css'
import CenterLayout from './components/CenterLayout'
import LeftLayout from './components/LeftLayout'
import Navbar from './components/Navbar'
import RightLayout from './components/RightLayout'

function App() {

  return (
    <>
      <Navbar/>
      <div className="grid grid-cols-4 lg:w-5/6 mx-auto mt-3">
        <LeftLayout/>
        <Outlet/>
        <RightLayout/>
      </div>
    </>
  )
}

export default App
