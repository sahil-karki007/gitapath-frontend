import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.username, form.password)
      navigate('/dashboard')
    } catch {
      setError('Invalid username or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f0e8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative', overflow: 'hidden' }}>

      {/* Background */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: `radial-gradient(circle at 20% 20%, rgba(74,124,89,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139,94,60,0.08) 0%, transparent 50%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', top: '5%', right: '5%', fontSize: '200px', opacity: 0.04, color: '#4a7c59', pointerEvents: 'none', fontFamily: 'serif', lineHeight: 1 }}>ॐ</div>
      <div style={{ position: 'fixed', bottom: '5%', left: '3%', fontSize: '150px', opacity: 0.04, color: '#8b5e3c', pointerEvents: 'none', fontFamily: 'serif', lineHeight: 1 }}>ॐ</div>

      <div style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }} className="fade-in">

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '24px', overflow: 'hidden', marginBottom: '16px', boxShadow: '0 12px 32px rgba(74,124,89,0.35)' }}>
        <img src="/icons/manifest-icon-192.maskable.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
          <h1 style={{ fontFamily: 'Crimson Text, serif', fontSize: '38px', fontWeight: '700', color: '#1a3d2a', marginBottom: '6px' }}>GitaPath</h1>
          <p style={{ fontSize: '14px', color: '#6b7c6e' }}>Apni Gita journey continue karo 🙏</p>
        </div>

        {/* Card */}
        <div style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderRadius: '28px', padding: '36px', border: '1px solid rgba(74,124,89,0.12)', boxShadow: '0 16px 48px rgba(0,0,0,0.08)' }}>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', fontSize: '13px', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px' }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

            {/* Username */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2d5a3d', marginBottom: '8px' }}>Username</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>👤</span>
                <input
                  type="text"
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  placeholder="Apna username daalo"
                  style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '12px', border: '1.5px solid #d1e8d6', background: '#f7faf8', fontSize: '14px', color: '#1a3d2a', outline: 'none', transition: 'all 0.2s', boxSizing: 'border-box' }}
                  onFocus={e => { e.target.style.borderColor = '#4a7c59'; e.target.style.background = 'white'; e.target.style.boxShadow = '0 0 0 3px rgba(74,124,89,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#d1e8d6'; e.target.style.background = '#f7faf8'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2d5a3d', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔒</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit(e)}
                  placeholder="Password daalo"
                  style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '12px', border: '1.5px solid #d1e8d6', background: '#f7faf8', fontSize: '14px', color: '#1a3d2a', outline: 'none', transition: 'all 0.2s', boxSizing: 'border-box' }}
                  onFocus={e => { e.target.style.borderColor = '#4a7c59'; e.target.style.background = 'white'; e.target.style.boxShadow = '0 0 0 3px rgba(74,124,89,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#d1e8d6'; e.target.style.background = '#f7faf8'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            </div>

            {/* Forgot Password Link */}
            <div style={{ textAlign: 'right', marginTop: '-8px' }}>
              <Link to="/forgot-password" style={{ color: '#4a7c59', fontSize: '13px', fontWeight: '500', textDecoration: 'none' }}>
                Password bhool gaye? 🔑
              </Link>
            </div>

            {/* Login Button */}
            <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', padding: '14px', borderRadius: '14px', border: 'none', background: loading ? '#9cbfa6' : 'linear-gradient(135deg, #1a3d2a, #4a7c59)', color: 'white', fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 6px 20px rgba(74,124,89,0.35)', transition: 'all 0.2s', letterSpacing: '0.3px' }}
              onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              {loading ? '⏳ Login ho raha hai...' : 'Login karo 🙏'}
            </button>
          </div>

          {/* Register Link */}
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #e8ede5', textAlign: 'center', fontSize: '13px', color: '#6b7c6e' }}>
            Account nahi hai?{' '}
            <Link to="/register" style={{ color: '#4a7c59', fontWeight: '700', textDecoration: 'none' }}>
              Register karo →
            </Link>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: '#9ca8a0', fontFamily: 'Crimson Text, serif', fontStyle: 'italic' }}>
          "Karmanye vadhikaraste ma phaleshu kadachana" 🌿
        </p>
      </div>
    </div>
  )
}