import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const navigate = useNavigate()

  async function submit(e: React.FormEvent){
    e.preventDefault()
    const body = { email: email.trim().toLowerCase(), password, phone: phone.trim() }
    const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const data = await res.json()
    if(res.ok){
      setMessage('Signup successful. Please login.')
      setTimeout(()=>navigate('/login'), 1200)
    }else{
      setMessage(data.message || 'Signup failed')
    }
  }

  return (
    <div>
      <h2>Sign up</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email id</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <label>Phone number</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} />
        </div>
        <button type="submit">Sign up</button>
      </form>
      <button onClick={()=>navigate('/login')}>Login</button>
      {message && <p>{message}</p>}
    </div>
  )
}
