import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import API from '../api/axios'

export default function ResetPassword() {
  const { uid, token } = useParams()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!password || !confirm) { setError('Dono fields fill karo'); return }
    if (password !== confirm) { setError('Passwords match nahi kar rahe!'); return }
    if (password.length < 6) { setError('Password kam se kam 6 characters ka hona chahiye'); return }

    setLoading(true)
    setError('')
    try {
      await API.post('/reset-password/', { uid, token, new_password: password })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 3000)
    } catch (err) {
      setError(err.response?.data?.error || 'Link expired ya invalid hai. Dobara try karo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f0e8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative', overflow: 'hidden' }}>

      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: `radial-gradient(circle at 20% 20%, rgba(74,124,89,0.1) 0%, transparent 50%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', top: '5%', right: '5%', fontSize: '200px', opacity: 0.04, color: '#4a7c59', pointerEvents: 'none', fontFamily: 'serif', lineHeight: 1 }}>ॐ</div>

      <div style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }} className="fade-in">

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '24px', background: 'linear-gradient(135deg, #1a3d2a, #4a7c59)', fontSize: '40px', marginBottom: '16px', boxShadow: '0 12px 32px rgba(74,124,89,0.35)' }}>🕉️</div>
          <h1 style={{ fontFamily: 'Crimson Text, serif', fontSize: '38px', fontWeight: '700', color: '#1a3d2a', marginBottom: '6px' }}>GitaPath</h1>
          <p style={{ fontSize: '14px', color: '#6b7c6e' }}>Naya password set karo 🔒</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderRadius: '28px', padding: '36px', border: '1px solid rgba(74,124,89,0.12)', boxShadow: '0 16px 48px rgba(0,0,0,0.08)' }}>

          {success ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
              <h2 style={{ fontFamily: 'Crimson Text, serif', fontSize: '24px', color: '#1a3d2a', marginBottom: '12px' }}>Password reset ho gaya! 🎉</h2>
              <p style={{ fontSize: '14px', color: '#6b7c6e', marginBottom: '24px' }}>3 seconds mein login page pe redirect ho rahe ho...</p>
              <Link to="/login" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: '99px', background: 'linear-gradient(135deg, #1a3d2a, #4a7c59)', color: 'white', fontSize: '14px', fontWeight: '600', textDecoration: 'none' }}>
                Login karo →
              </Link>
            </div>
          ) : (
            <div>
              <h2 style={{ fontFamily: 'Crimson Text, serif', fontSize: '24px', color: '#1a3d2a', marginBottom: '8px' }}>Naya Password Set Karo</h2>
              <p style={{ fontSize: '13px', color: '#6b7c6e', marginBottom: '24px' }}>Strong password rakho — kam se kam 6 characters!</p>

              {error && (
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', fontSize: '13px', color: '#dc2626' }}>
                  ⚠️ {error}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2d5a3d', marginBottom: '8px' }}>Naya Password</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔒</span>
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Naya password daalo"
                      style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '12px', border: '1.5px solid #d1e8d6', background: '#f7faf8', fontSize: '14px', color: '#1a3d2a', outline: 'none', transition: 'all 0.2s', boxSizing: 'border-box' }}
                      onFocus={e => { e.target.style.borderColor = '#4a7c59'; e.target.style.background = 'white'; e.target.style.boxShadow = '0 0 0 3px rgba(74,124,89,0.1)' }}
                      onBlur={e => { e.target.style.borderColor = '#d1e8d6'; e.target.style.background = '#f7faf8'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2d5a3d', marginBottom: '8px' }}>Password Confirm Karo</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔒</span>
                    <input
                      type="password"
                      value={confirm}
                      onChange={e => setConfirm(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                      placeholder="Password dobara daalo"
                      style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '12px', border: '1.5px solid #d1e8d6', background: '#f7faf8', fontSize: '14px', color: '#1a3d2a', outline: 'none', transition: 'all 0.2s', boxSizing: 'border-box' }}
                      onFocus={e => { e.target.style.borderColor = '#4a7c59'; e.target.style.background = 'white'; e.target.style.boxShadow = '0 0 0 3px rgba(74,124,89,0.1)' }}
                      onBlur={e => { e.target.style.borderColor = '#d1e8d6'; e.target.style.background = '#f7faf8'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                </div>
              </div>

              <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', padding: '14px', borderRadius: '14px', border: 'none', background: loading ? '#9cbfa6' : 'linear-gradient(135deg, #1a3d2a, #4a7c59)', color: 'white', fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 6px 20px rgba(74,124,89,0.35)', transition: 'all 0.2s' }}>
                {loading ? '⏳ Reset ho raha hai...' : 'Password Reset Karo 🔒'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}