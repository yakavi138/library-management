import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Layouts from './Component/Layouts'
import BookList from './Pages/BookList'
import Memberlist from './Pages/Memberlist'
import MemberForm from './Pages/MemberForm'
import BookForm from './Pages/BookForm'



const App = () => {
  return (

     <Routes>
      <Route path='/login' element={<Login />}/>

      <Route path='/' element={<Layouts />}>
          <Route index element={<Navigate to="/books"/>}/>
          <Route path='books' element={<BookList />}/>
          <Route path='books/add' element={<BookForm/>}/>
          <Route path='members' element={<Memberlist />}/>
          <Route path='members/add' element={<MemberForm />}/>
          

        </Route>     
     </Routes>
   )
                 }

export default App
