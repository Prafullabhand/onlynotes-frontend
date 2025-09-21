import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar(){
  return (
    <aside className='sidebar'>
      <div className='mb-6'>
        <h2 className='text-lg font-semibold'>Menu</h2>
      </div>
      <nav className='flex flex-col gap-2'>
        <Link to='/' className='py-2 px-3 rounded hover:bg-slate-50'>All Notes</Link>
        <a className='py-2 px-3 rounded hover:bg-slate-50' href='#'>Categories</a>
        <a className='py-2 px-3 rounded hover:bg-slate-50' href='#'>About</a>
      </nav>
    </aside>
  )
}
