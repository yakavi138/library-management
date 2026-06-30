
import { useState } from 'react'
import Navabar from './Navabar'
import { Outlet } from 'react-router-dom'

const Layouts = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '9780743273565',
      category: 'Fiction',
      copies: 5
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '9780061120084',
      category: 'Fiction',
      copies: 3
    }
  ])

  const [members, setMembers] = useState([
    {
      id: 1,
      fullName: 'Yakavi V',
      email: 'yakavi@example.com',
      phone: '+91 9025492184',
      membershipType: 'Premium',
      status: 'Active'
    },
    {
      id: 2,
      fullName: 'Poonguzhali V',
      email: 'poonguzhali@example.com',
      phone: '+91 87654 32109',
      membershipType: 'Student',
      status: 'Active'
    },
    {
      id: 3,
      fullName: 'Akshay K',
      email: 'akshay@example.com',
      phone: '+91 76543 21098',
      membershipType: 'Alumni',
      status: 'Suspended'
    }
  ])

  return (
    <div>
        <Navabar />
        <main className='flex-grow max-w-6xl w-full mx-auto px-4 py-8'>
          <Outlet context={{ books, setBooks, members, setMembers }} />
        </main>
    </div>
  )
}

export default Layouts