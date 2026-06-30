import { useState } from 'react'
import { useOutletContext, useNavigate, Link } from 'react-router-dom'

const MemberForm = () => {
  const { setMembers } = useOutletContext()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    membershipType: 'Student',
    status: 'Active',
    address: ''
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
    const newMember = {
      id: Date.now(),
      ...formData
    }
    setMembers(prev => [...prev, newMember])
    navigate('/members')
  }

  return (
    <div className='max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-lg border border-gray-300 shadow-sm'>
      <div className='flex items-center justify-between border-b pb-4'>
        <h1 className='text-2xl font-bold text-gray-700'>Add New Member</h1>
        <Link to='/members' className='text-blue-500 hover:underline'>Back to list</Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='md:col-span-2'>
            <label htmlFor='fullName' className='block text-gray-700 font-semibold mb-1'>Full Name *</label>
            <input 
              type='text' 
              name='fullName' 
              id='fullName' 
              value={formData.fullName}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='email' className='block text-gray-700 font-semibold mb-1'>Email Address *</label>
            <input 
              type='email' 
              name='email' 
              id='email' 
              value={formData.email}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='phone' className='block text-gray-700 font-semibold mb-1'>Phone Number *</label>
            <input 
              type='tel' 
              name='phone' 
              id='phone' 
              value={formData.phone}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded' 
              required 
            />
          </div>

          <div>
            <label htmlFor='membershipType' className='block text-gray-700 font-semibold mb-1'>Membership Type *</label>
            <select 
              name='membershipType' 
              id='membershipType' 
              value={formData.membershipType}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded bg-white'
            >
              <option value='Student'>Student</option>
              <option value='Faculty'>Faculty</option>
              <option value='Regular'>Regular / General</option>
            </select>
          </div>

          <div>
            <label htmlFor='status' className='block text-gray-700 font-semibold mb-1'>Membership Status *</label>
            <select 
              name='status' 
              id='status' 
              value={formData.status}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded bg-white'
            >
              <option value='Active'>Active</option>
              <option value='Inactive'>Inactive</option>
              <option value='Suspended'>Suspended</option>
            </select>
          </div>

          <div className='md:col-span-2'>
            <label htmlFor='address' className='block text-gray-700 font-semibold mb-1'>Address</label>
            <textarea 
              name='address' 
              id='address' 
              rows='3' 
              value={formData.address}
              onChange={handleChange}
              className='w-full border border-gray-300 p-2.5 rounded'
            ></textarea>
          </div>

          <div className='md:col-span-2 pt-4 flex justify-end gap-3'>
            <Link to='/members' className='bg-gray-100 font-semibold hover:bg-gray-300 text-gray-500 px-5 py-2.5 border border-gray-300 rounded'>Cancel</Link>
            <button type='submit' className='bg-blue-600 font-bold text-white px-5 py-2.5 rounded hover:bg-blue-700 cursor-pointer'>Add Member</button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default MemberForm