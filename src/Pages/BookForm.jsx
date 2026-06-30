import { useState } from 'react'
import { useOutletContext, useNavigate, Link } from 'react-router-dom'

const BookForm = () => {
  const { setBooks } = useOutletContext()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    publishedYear: '',
    copies: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newBook = {
      id: Date.now(),
      ...formData,
      copies: parseInt(formData.copies) || 0
    }
    setBooks(prev => [...prev, newBook])
    navigate('/books')
  }

  return (
    <div className='max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-lg border border-gray-300 shadow-sm'>
      <div className='flex items-center justify-between border-b pb-4'>
        <h1 className='text-2xl font-bold text-gray-700'>Add New Books</h1>
        <Link to='/books' className='text-blue-500 hover:underline'>Back to list</Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='md:col-span-2'>
            <label htmlFor='title' className='block text-gray-700 font-semibold mb-1'>Book Title *</label>
            <input 
              type='text' 
              name='title' 
              id='title' 
              value={formData.title}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='author' className='block text-gray-700 font-semibold mb-1'>Author *</label>
            <input 
              type='text' 
              name='author' 
              id='author' 
              value={formData.author}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='isbn' className='block text-gray-700 font-semibold mb-1'>ISBN *</label>
            <input 
              type='text' 
              name='isbn' 
              id='isbn' 
              value={formData.isbn}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='category' className='block text-gray-700 font-semibold mb-1'>Genre / Category</label>
            <input 
              type='text' 
              name='category' 
              id='category' 
              value={formData.category}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
            />
          </div>

          <div>
            <label htmlFor='publishedYear' className='block text-gray-700 font-semibold mb-1'>Published Year</label>
            <input 
              type='text' 
              name='publishedYear' 
              id='publishedYear' 
              value={formData.publishedYear}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
            />
          </div>

          <div>
            <label htmlFor='copies' className='block text-gray-700 font-semibold mb-1'>Total Copies</label>
            <input 
              type='number' 
              name='copies' 
              id='copies' 
              value={formData.copies}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
            />
          </div>

          <div className='md:col-span-2 pt-4 flex justify-end gap-3'>
            <Link to='/books' className='bg-gray-100 font-semibold hover:bg-gray-300 text-gray-500 px-5 py-2.5 border border-gray-300 rounded'>Cancel</Link>
            <button type='submit' className='bg-blue-600 font-bold text-white px-5 py-2.5 rounded hover:bg-blue-700 cursor-pointer'>Add Books</button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default BookForm