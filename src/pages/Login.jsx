import React, { useContext, useState } from 'react'
import { login } from '../services/api'
import { AuthContext } from '../contexts/AuthContext'

export default function Login(){
  const { setSession } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e) => {
  e.preventDefault();
  const res = await login(email, password);   // ✅ pass args separately
  if (res.token) {
    setSession(res.token, res.user);
    window.location.href = '/';
  } else {
    setErr(res.message || 'Login failed');
  }
};

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-full max-w-md'>
        <div className='card'>
          <h2 className='text-2xl font-semibold mb-2'>Welcome back</h2>
          <p className='text-sm text-slate-500 mb-4'>Sign in to access notes</p>
          <form onSubmit={submit} className='flex flex-col gap-3'>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='border rounded px-3 py-2' />
            <input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' className='border rounded px-3 py-2' />
            <button className='button bg-primary text-white'>Login</button>
            {err && <div className='text-red-500 text-sm'>{err}</div>}
          </form>
        </div>
        <div className='mt-4 text-center text-sm'>
          Don't have an account? <a href='/register' className='text-primary'>Create one</a>
        </div>
      </div>
    </div>
  )
}
