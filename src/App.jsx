import React from 'react'
import { Route, Routes } from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'
import Navbar from './componets/Navbar'
import Home from './pages/Home'

const App = () => {
  return (
     <div className='overflow-x-hidden'>
        <Navbar/>
        <Routes>
            <Route path='/'  element={<Home/>}/>
        </Routes>
     </div>
  )
}

export default App