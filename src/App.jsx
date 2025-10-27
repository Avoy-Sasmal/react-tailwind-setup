import React from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'

const App = () => {
  return (
<BrowserRouter>
<Navbar/>
 <Routes>
   <Route path='/'  element={<Home/>}></Route>
 </Routes>
<Footer/>
</BrowserRouter>
  )
}

export default App


