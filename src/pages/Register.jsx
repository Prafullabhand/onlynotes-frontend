import React, { useContext, useState } from 'react'
import { register } from '../services/api'
import { AuthContext } from '../contexts/AuthContext'

export default function Register(){
  const { setSession } = useContext(AuthContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const res = await register({ name, email, password })
    if (res.token){
      setSession(res.token, res.user)
      window.location.href = '/'
    } else {
      alert(res.message || 'Register failed')
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-full max-w-md'>
        <div className='card'>
          <h2 className='text-2xl font-semibold mb-2'>Create account</h2>
          <form onSubmit={submit} className='flex flex-col gap-3'>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder='Full name' className='border rounded px-3 py-2' />
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='border rounded px-3 py-2' />
            <input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' className='border rounded px-3 py-2' />
            <button className='button bg-accent text-white'>Create account</button>
          </form>
        </div>
        <div className='mt-4 text-center text-sm'>
          Already have an account? <a href='/login' className='text-primary'>Login</a>
        </div>
      </div>
    </div>
  )
}
