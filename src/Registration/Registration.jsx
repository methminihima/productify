import { useState } from 'react'
import '../Login/Login.css'

export default function Registration({ setView }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const validate = () => {
    const e = {}
    if(!name) e.name = 'Name is required'
    if(!email) e.email = 'Email is required'
    else if(!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Please enter a valid email'
    if(!password) e.password = 'Password is required'
    else if(password.length < 6) e.password = 'Password must be at least 6 characters'
    if(password !== confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    setNotice('')
    const e = validate()
    setErrors(e)
    if(Object.keys(e).length) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    setNotice('Account created (demo). You can now sign in.')
    // optionally switch to login after a short delay
    setTimeout(()=>{ if(setView) setView('login') }, 1100)
  }

  return (
    <div className="login-page" role="main">
      <form className="login-card" onSubmit={onSubmit} aria-labelledby="register-heading">
        <div className="login-header">
          <div className="brand-dot" aria-hidden></div>
          <div>
            <h2 id="register-heading" className="login-title">Create account</h2>
            <div className="login-sub">Create a new account to get started</div>
          </div>
        </div>

        <div className="form-row field">
          <label className="small" htmlFor="name">Full name</label>
          <input id="name" className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-row field">
          <label className="small" htmlFor="email">Email</label>
          <input id="email" className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@company.com" />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-row field">
          <div className="inline" style={{justifyContent:'space-between'}}>
            <label className="small" htmlFor="password">Password</label>
            <button type="button" className="show-pass" onClick={()=>setShow(s=>!s)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
          </div>
          <input id="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} type={show ? 'text' : 'password'} placeholder="Choose a password" />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>

        <div className="form-row field">
          <label className="small" htmlFor="confirm">Confirm password</label>
          <input id="confirm" className="input" value={confirm} onChange={e=>setConfirm(e.target.value)} type={show ? 'text' : 'password'} placeholder="Repeat password" />
          {errors.confirm && <div className="error">{errors.confirm}</div>}
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" type="submit" disabled={loading} aria-busy={loading}>{loading ? 'Creating…' : 'Create account'}</button>
          <button type="button" className="btn secondary" style={{marginLeft:8}} onClick={()=>{ setName(''); setEmail(''); setPassword(''); setConfirm(''); setErrors({}); setNotice('') }}>Clear</button>
        </div>

        {notice && <div style={{marginTop:12}} className="small" role="status">{notice}</div>}

        <div style={{marginTop:12, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div className="small">Already have an account?</div>
          <button type="button" className="btn secondary" onClick={()=> setView ? setView('login') : null}>Sign in</button>
        </div>
      </form>
    </div>
  )
}
