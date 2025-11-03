import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './Login.css'

export default function Login({ setView }){
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const validate = () => {
    const e = {}
    if(!email) e.email = 'Email is required'
    else if(!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Please enter a valid email'
    if(!password) e.password = 'Password is required'
    else if(password.length < 6) e.password = 'Password must be at least 6 characters'
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    setNotice('')
    const e = validate()
    setErrors(e)
    if(Object.keys(e).length) return

    setLoading(true)
    // simulate server call
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)

    // Navigate to Vendor Dashboard after successful login
    navigate('/VendorDashboard')
  }

  return (
    <div className="login-page" role="main">
      <form className="login-card" onSubmit={onSubmit} aria-labelledby="login-heading">
        <div className="login-header">
          <div className="brand-dot" aria-hidden></div>
          <div>
            <h2 id="login-heading" className="login-title">Welcome back</h2>
            <div className="login-sub">Sign in to continue to your account</div>
          </div>
        </div>

        <div className="form-row field">
          <label className="small" htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            type="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <div id="email-error" className="error">{errors.email}</div>}
        </div>

        <div className="form-row field">
          <div className="inline" style={{justifyContent:'space-between'}}>
            <label className="small" htmlFor="password">Password</label>
            <button type="button" className="show-pass" onClick={()=>setShow(s=>!s)} aria-pressed={show}>
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
          <input
            id="password"
            className="input"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            type={show ? 'text' : 'password'}
            placeholder="Enter your password"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'pass-error' : undefined}
          />
          {errors.password && <div id="pass-error" className="error">{errors.password}</div>}
        </div>

        <div className="actions">
          <label className="remember">
            <input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} />
            <span className="small">Remember me</span>
          </label>
          <a className="small" href="#" onClick={(e)=>{e.preventDefault(); alert('Reset password flow (demo)')}}>Forgot?</a>
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" type="submit" disabled={loading} aria-busy={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <button type="button" className="btn secondary" style={{marginLeft:8}} onClick={()=>{setEmail(''); setPassword(''); setErrors({}); setNotice('')}}>Clear</button>
        </div>

        {notice && <div style={{marginTop:12}} className="small" role="status">{notice}</div>}

        <div style={{marginTop:12, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div className="small">New here?</div>
          <button type="button" className="btn secondary" onClick={()=> setView ? setView('register') : null}>
            Create account
          </button>
        </div>

        <div className="social-row" aria-hidden={false} style={{marginTop:16}}>
          <div className="social" onClick={()=>alert('Continue with Google (demo)')}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fill="#EA4335" d="M21.35 11.1h-9.2v2.92h5.25C16.2 16.5 13.95 18 11 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c2.03 0 3.87.77 5.25 2.03l2.33-2.33C16.9 2.36 14.07 1 11 1 5.48 1 1 5.48 1 11s4.48 10 10 10c5.52 0 10-4.48 10-10 0-.67-.07-1.33-.15-1.9z"/></svg>
            <span className="small">Google</span>
          </div>
          <div className="social" onClick={()=>alert('Continue with GitHub (demo)')}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fill="#fff" d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.4-3.88-1.4-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.75-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.48.11-3.08 0 0 .97-.31 3.18 1.18A11.1 11.1 0 0112 6.8c.98.0 1.97.13 2.9.38 2.2-1.5 3.17-1.18 3.17-1.18.64 1.6.24 2.79.12 3.08.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.8 1.08.8 2.18 0 1.57-.01 2.83-.01 3.22 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12 24 5.73 18.27.5 12 .5z"/></svg>
            <span className="small">GitHub</span>
          </div>
        </div>
      </form>
    </div>
  )
}
