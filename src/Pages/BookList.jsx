import { useOutletContext, Link } from 'react-router-dom'

const BookList = () => {
  const { books, setBooks } = useOutletContext()

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(b => b.id !== id))
    }
  } 
  return (
    <div className='max-w-5xl mx-auto p-6 space-y-6 bg-white shadow-sm border border-gray-100'>
      <div className='flex flex-col sm:flex-row justify-between items center border-b pb-4 gap-4'>
        <h2 className='text-2xl font-bold text-gray-500'>Manage Books</h2>

      
        <Link to='/books/add' className='bg-blue-600 font-bold text-white p-3 rounded'>+ Add New Books</Link>
      </div>
      <div className='coverflow-x-auto border border-b border-gray-200 rounded-md'>

        <table className='w-full text-left border-collapse'>
          <thead>
            <tr className='bg-gray-100 border border-b border-gray-200'>
              <th className='p-4 font-semibold text-gray-600'>Book Details</th>
              <th className='p-4 font-semibold text-gray-600'>ISBN & Category</th>
              <th className='p-4 font-semibold text-gray-600'>Stock Status</th>
              <th className='p-4 font-semibold text-gray-600'>Actions</th>
            </tr>

          </thead>

          <tbody>
            {books.length > 0 ? (
              books.map((b) => (
                <tr key={b.id} className='border-b border-gray-150 hover:bg-gray-50'>
                  <td className='p-4'>
                    <div className='font-semibold text-gray-800'>{b.title}</div>
                    <div className='text-sm text-gray-500'>by {b.author}</div>
                  </td>
                  <td className='p-4'>
                    <div className='text-gray-800'>{b.isbn}</div>
                    <div className='text-sm text-gray-500'>{b.category}</div>
                  </td>
                  <td className='p-4'>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded border ${
                      b.copies > 0 
                        ? 'bg-green-50 text-green-700 border-green-100' 
                        : 'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {b.copies > 0 ? `${b.copies} Available` : 'Out of Stock'}
                    </span>
                  </td>
                  <td className='p-4 space-x-3'>
                    <Link to="#" className='text-blue-600 hover:underline font-semibold'>Edit</Link>
                    <button onClick={() => handleDelete(b.id)} className='text-red-600 hover:underline font-semibold cursor-pointer'>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr className='p-8' >
                <td colSpan='4' className='p-8 text-center text-gray-500 font-semibold'> No books registered in the catalogue yet.</td>
              </tr>
            )}
          </tbody>

          
        </table>
      </div>
    </div>
  )
}

export default BookList