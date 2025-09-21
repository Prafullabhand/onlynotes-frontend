import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

export default function Navbar(){
  const { user, logout } = useContext(AuthContext)
  return (
    <div className='header'>
      <div className='flex items-center gap-4'>
        <h1 className='text-2xl font-semibold'>OnlyNotes</h1>
        <span className='text-sm text-slate-500'>Academic PDFs for students</span>
      </div>
      <div className='flex items-center gap-3'>
        {!user && <Link to='/login' className='button bg-primary text-white'>Login</Link>}
        {!user && <Link to='/register' className='button border border-slate-200'>Register</Link>}
        {user && user.role === 'admin' && <Link to='/admin' className='button border bg-white'>Upload</Link>}
        {user && <button onClick={logout} className='button border'>Logout</button>}
      </div>
    </div>
  )
}
