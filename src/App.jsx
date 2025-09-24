import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddLeads from './pages/AddLeads'
import { ToastContainer } from 'react-toastify'
import EditLeads from './pages/EditLeads'



function App() {
 

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/add/leads' element={<AddLeads/>}/>
         <Route path='/edit/leads/:id' element={<EditLeads/>}/>
      </Routes>
      <ToastContainer position='top-right' theme='light'/>
    </>
  )
}

export default App
