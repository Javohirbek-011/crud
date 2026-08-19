import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Users from './Users'
import CreateUser from './CreateUser'
import UpdateUser from './UpdateUser'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Users />} path='/' />
          <Route element={<CreateUser />} path='/create' />
          <Route element={<UpdateUser />} path='/update/:id' />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
