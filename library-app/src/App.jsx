import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Routes, Route, Router, Navigate, BrowserRouter} from 'react-router-dom'
// import './App.css'
import Login from './Components/Login'
import AdminHome from './Components/AdminHome'
import UserHome from './Components/UserHome'
import CreateBook from './Components/CreateBook'
import AvailableBooks from './Components/AvailableBooks'
import CreateUser from './Components/CreateUser'
import Pendingbooks from './Components/Pendingbooks'
import RentBook from './Components/RentBook'
import Users from './Components/Users'
import History from './Components/History'
import Borrow from './Components/Borrow'
import UserDetails from './Components/UserDetails'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to="/login" />}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/createuser' element={<CreateUser></CreateUser>}></Route>
        <Route path='/userspage' element={<Users></Users>}></Route>
        {/* <Route path={`/availablebooks/:username`} element={<AvailableBooks></AvailableBooks>}></Route> */}
        <Route path='/availablebooks' element={<AvailableBooks></AvailableBooks>}></Route>
        <Route path='/createbook' element={<CreateBook></CreateBook>}></Route>
        <Route path={`/rentbook/:bookId`} element={<RentBook></RentBook>}></Route>
        <Route path='/adminhome' element={<AdminHome></AdminHome>}></Route>
        <Route path='/pendingbooks' element={<Pendingbooks></Pendingbooks>}></Route>
        <Route path={`/userhome`} element={<UserHome></UserHome>}></Route>
        <Route path= {`/history/:username`} element={<History></History>}></Route>
        <Route path='/borrow' element={<Borrow></Borrow>}></Route>

        <Route path={`userdetails`} element={<UserDetails></UserDetails>}></Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
