import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MyTodo from './Component.jsx/MyTodo'
import Api from './Component.jsx/Api'
import User from './Component.jsx/User'
import PlacHolder from './Component.jsx/PlacHolder'
import PaymentHandling from './Component.jsx/PaymentHandling'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<MyTodo/>} />
        <Route  path='/myTodo' element={<MyTodo/>} />
        <Route path='/api' element={<Api/>} />
        <Route  path='/user'  element={<User/>} />
        <Route path='/Placholder' element={<PlacHolder/>}  />
        <Route path='/PaymentHandling' element={<PaymentHandling/>}/>
      </Routes> 
    </div>
  )
}

export default App