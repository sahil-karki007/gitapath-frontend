import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [chapters, setChapters] = useState([])
  const [progress, setProgress] = useState([])
  const [lastRead, setLastRead] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [chapRes, progRes] = await Promise.all([
          API.get('/chapters/'),
          API.get('/progress/'),
        ])
        setChapters(chapRes.data)
        setProgress(progRes.data)
        try {
          const lastRes = await API.get('/last-read/')
          setLastRead(lastRes.data)
        } catch { setLastRead(null) }
      } catch { console.error('Error') }
      finally { setLoading(false) }
    }
    fetchData()
  }, [])

  const isCompleted = (n) => progress.some(p => p.chapter.number === n && p.is_completed)
  const completedCount = chapters.filter(ch => isCompleted(ch.number)).length
  const readVerses = chapters.filter(ch => isCompleted(ch.number)).reduce((s, c) => s + c.total_verses, 0)
  const pct = chapters.length ? Math.round((completedCount / 18) * 100) : 0

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a1628' }}>
      <div className="text-center">
        <div style={{ fontSize: '60px', marginBottom: '16px', animation: 'spin 3s linear infinite' }}>🕉️</div>
        <p style={{ color: '#a8c5a0', fontSize: '16px', letterSpacing: '2px' }}>LOADING YOUR JOURNEY...</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f5f0e8', position: 'relative', overflow: 'hidden' }}>

      {/* Background decorative elements */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(74,124,89,0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(139,94,60,0.08) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)
        `,
        pointerEvents: 'none', zIndex: 0
      }} />

      {/* Decorative Om symbols */}
      <div style={{ position: 'fixed', top: '10%', right: '5%', fontSize: '120px', opacity: 0.04, color: '#4a7c59', pointerEvents: 'none', zIndex: 0, fontFamily: 'serif' }}>ॐ</div>
      <div style={{ position: 'fixed', bottom: '10%', left: '3%', fontSize: '100px', opacity: 0.04, color: '#8b5e3c', pointerEvents: 'none', zIndex: 0, fontFamily: 'serif' }}>ॐ</div>

      {/* Navbar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(74,124,89,0.15)',
        padding: '0 24px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 20px rgba(0,0,0,0.06)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #4a7c59, #6aab7d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', boxShadow: '0 2px 8px rgba(74,124,89,0.3)'
          }}>🕉️</div>
          <span style={{ fontSize: '22px', fontWeight: '700', fontFamily: 'Crimson Text, serif', color: '#1a3d2a', letterSpacing: '0.5px' }}>
            GitaPath
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#f0f7f2', borderRadius: '99px',
            padding: '6px 14px', border: '1px solid #d1e8d6'
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #4a7c59, #2d5a3d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: '12px', fontWeight: '700'
            }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <span style={{ fontSize: '13px', color: '#2d5a3d', fontWeight: '500' }}>{user?.username}</span>
          </div>

          <button onClick={() => navigate('/bookmarks')} style={{
            padding: '8px 16px', borderRadius: '99px', border: '1.5px solid #d1e8d6',
            background: 'white', color: '#4a7c59', fontSize: '13px', fontWeight: '600',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            transition: 'all 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#4a7c59'; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#4a7c59' }}>
            🔖 Bookmarks
          </button>

          <button onClick={logout} style={{
            padding: '8px 16px', borderRadius: '99px', border: '1.5px solid #fecaca',
            background: 'white', color: '#dc2626', fontSize: '13px', fontWeight: '600',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#dc2626' }}>
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 16px', position: 'relative', zIndex: 1 }}>

        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }} className="fade-in">
          <div style={{
            display: 'inline-block', padding: '6px 18px', borderRadius: '99px',
            background: 'linear-gradient(135deg, rgba(74,124,89,0.12), rgba(74,124,89,0.06))',
            border: '1px solid rgba(74,124,89,0.2)', marginBottom: '16px'
          }}>
            <span style={{ fontSize: '12px', color: '#4a7c59', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>
              🌿 Your Sacred Journey
            </span>
          </div>
          <h1 style={{ fontFamily: 'Crimson Text, serif', fontSize: '42px', fontWeight: '700', color: '#1a3d2a', marginBottom: '8px', lineHeight: '1.2' }}>
            Jai Shri Krishna, {user?.username}! 🙏
          </h1>
          <p style={{ color: '#6b7c6e', fontSize: '15px' }}>Aaj kaunsa adhyaay padhoge?</p>
        </div>

        {/* Continue Reading Banner */}
        {lastRead && (
          <div onClick={() => navigate(`/chapter/${lastRead.verse.chapter_number || lastRead.verse.chapter}?verse=${lastRead.verse.verse_number}`)}
            className="fade-in"
            style={{
              background: 'linear-gradient(135deg, #1a3d2a, #2d5a3d, #4a7c59)',
              borderRadius: '20px', padding: '20px 28px', marginBottom: '28px',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: '0 8px 32px rgba(74,124,89,0.3)',
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(74,124,89,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(74,124,89,0.3)' }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '6px' }}>
                📖 Continue from where you left
              </p>
              <p style={{ color: 'white', fontSize: '18px', fontWeight: '600', fontFamily: 'Crimson Text, serif' }}>
                Shloka {lastRead.verse.verse_number} — wahan se shuru karo 🙏
              </p>
            </div>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '22px'
            }}>→</div>
          </div>
        )}

        {/* Progress Section */}
        <div className="fade-in" style={{
          background: 'white', borderRadius: '24px', padding: '28px',
          marginBottom: '32px', border: '1px solid #e8ede5',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontFamily: 'Crimson Text, serif', fontSize: '22px', color: '#1a3d2a', fontWeight: '700' }}>
              📊 Progress
            </h2>
            <span style={{
              background: pct === 100 ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #4a7c59, #6aab7d)',
              color: 'white', fontSize: '13px', fontWeight: '700',
              padding: '4px 14px', borderRadius: '99px'
            }}>
              {pct === 100 ? '🏆 Complete!' : `${pct}% done`}
            </span>
          </div>

          {/* Progress Bar */}
          <div style={{ background: '#f0f0e8', borderRadius: '99px', height: '14px', marginBottom: '8px', overflow: 'hidden', position: 'relative' }}>
            <div style={{
              width: `${pct}%`, height: '100%', borderRadius: '99px',
              background: 'linear-gradient(90deg, #2d5a3d, #4a7c59, #6aab7d)',
              transition: 'width 1s ease',
              boxShadow: '0 2px 8px rgba(74,124,89,0.4)',
              position: 'relative', overflow: 'hidden'
            }}>
              {/* Shimmer effect */}
              <div style={{
                position: 'absolute', top: 0, left: '-100%', right: 0, bottom: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shimmerBar 2s infinite'
              }} />
            </div>
          </div>
          <p style={{ fontSize: '12px', color: '#9ca8a0', marginBottom: '20px' }}>
            {completedCount} of 18 chapters • {readVerses} of 700 shlokas
          </p>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            {[
              { icon: '✅', val: completedCount, label: 'Chapters Done', color: '#4a7c59', bg: '#f0f7f2' },
              { icon: '📖', val: readVerses, label: 'Shlokas Padhe', color: '#1e40af', bg: '#eff6ff' },
              { icon: '⏳', val: 18 - completedCount, label: 'Baaki Hain', color: '#92400e', bg: '#fffbf0' },
              { icon: '🔥', val: `${pct}%`, label: 'Complete', color: '#dc2626', bg: '#fef2f2' },
            ].map(({ icon, val, label, color, bg }) => (
              <div key={label} style={{
                background: bg, borderRadius: '16px', padding: '16px',
                textAlign: 'center', border: `1px solid ${color}20`
              }}>
                <div style={{ fontSize: '24px', marginBottom: '6px' }}>{icon}</div>
                <div style={{ fontSize: '26px', fontWeight: '800', color, marginBottom: '4px', fontFamily: 'Crimson Text, serif' }}>{val}</div>
                <div style={{ fontSize: '11px', color: '#6b7c6e', fontWeight: '500' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontFamily: 'Crimson Text, serif', fontSize: '26px', color: '#1a3d2a', fontWeight: '700' }}>
              📚 18 Adhyaay
            </h2>
            <span style={{ fontSize: '13px', color: '#6b7c6e' }}>
              {completedCount} completed
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {chapters.map((ch, i) => {
              const done = isCompleted(ch.number)
              return (
                <div key={ch.number}
                  onClick={() => navigate(`/chapter/${ch.number}`)}
                  className="fade-in"
                  style={{
                    animationDelay: `${i * 40}ms`,
                    background: done
                      ? 'linear-gradient(135deg, #1a3d2a, #2d5a3d)'
                      : 'white',
                    borderRadius: '20px', padding: '20px',
                    cursor: 'pointer',
                    border: done ? 'none' : '1px solid #e8ede5',
                    boxShadow: done
                      ? '0 8px 24px rgba(74,124,89,0.3)'
                      : '0 2px 12px rgba(0,0,0,0.05)',
                    transition: 'all 0.3s',
                    position: 'relative', overflow: 'hidden'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-5px)'
                    e.currentTarget.style.boxShadow = done
                      ? '0 16px 40px rgba(74,124,89,0.4)'
                      : '0 12px 32px rgba(0,0,0,0.12)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = done
                      ? '0 8px 24px rgba(74,124,89,0.3)'
                      : '0 2px 12px rgba(0,0,0,0.05)'
                  }}>

                  {/* Decorative corner */}
                  {done && (
                    <div style={{
                      position: 'absolute', top: 0, right: 0,
                      width: '60px', height: '60px',
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: '0 20px 0 60px'
                    }} />
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: done ? 'rgba(255,255,255,0.15)' : '#f0f7f2',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '13px', fontWeight: '800',
                      color: done ? 'white' : '#4a7c59'
                    }}>
                      {done ? '✓' : ch.number}
                    </div>
                    <span style={{
                      fontSize: '11px', fontWeight: '600',
                      color: done ? 'rgba(255,255,255,0.5)' : '#9ca8a0',
                      background: done ? 'rgba(255,255,255,0.1)' : '#f5f5f0',
                      padding: '3px 8px', borderRadius: '99px'
                    }}>
                      {ch.total_verses} shlokas
                    </span>
                  </div>

                  <div style={{
                    fontSize: '14px', fontWeight: '700', lineHeight: '1.3', marginBottom: '6px',
                    color: done ? 'white' : '#1a3d2a'
                  }}>
                    {ch.name}
                  </div>

                  <div style={{
                    fontSize: '12px', fontFamily: 'Crimson Text, serif',
                    color: done ? 'rgba(255,255,255,0.55)' : '#8b5e3c'
                  }}>
                    {ch.sanskrit_name}
                  </div>

                  {done && (
                    <div style={{
                      marginTop: '12px', paddingTop: '12px',
                      borderTop: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '11px', color: 'rgba(255,255,255,0.5)',
                      display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                      ✨ Completed
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer Quote */}
        <div style={{ textAlign: 'center', marginTop: '48px', padding: '24px' }}>
          <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '18px', color: '#8b5e3c', fontStyle: 'italic' }}>
            "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन"
          </p>
          <p style={{ fontSize: '12px', color: '#9ca8a0', marginTop: '6px' }}>
            Bhagavad Gita 2.47
          </p>
        </div>

      </div>
    </div>
  )
}