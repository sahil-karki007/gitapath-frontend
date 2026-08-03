import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import API from '../api/axios'

export default function Chapter() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [chapter, setChapter] = useState(null)
  const [bookmarks, setBookmarks] = useState([])
  const [completed, setCompleted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [animating, setAnimating] = useState(false)
  const [slideClass, setSlideClass] = useState('')
  const contentRef = useRef(null)

  useEffect(() => {
    setLoading(true)
    const fetchData = async () => {
      try {
        const [chapRes, progRes, bookRes] = await Promise.all([
          API.get(`/chapters/${id}/`),
          API.get('/progress/'),
          API.get('/bookmarks/'),
        ])
        setChapter(chapRes.data)
        setBookmarks(bookRes.data.map(b => b.verse.id))
        setCompleted(progRes.data.some(p => p.chapter.number === parseInt(id) && p.is_completed))
      } catch { console.error('Error') }
      finally { setLoading(false) }
    }
    fetchData()
  }, [id])

  useEffect(() => {
    setAnimating(false)
    setSlideClass('slide-in-right')
    const t = setTimeout(() => setSlideClass(''), 400)
    return () => clearTimeout(t)
  }, [id])

  useEffect(() => {
    if (!loading && location.search) {
      const params = new URLSearchParams(location.search)
      const verseNum = params.get('verse')
      if (verseNum) {
        setTimeout(() => {
          const el = document.getElementById(`verse-${verseNum}`)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' })
            el.style.boxShadow = '0 0 0 3px #4a7c59'
            setTimeout(() => el.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)', 2000)
          }
        }, 300)
      }
    }
  }, [loading, location.search])

  const navigateChapter = (targetId, direction) => {
    if (animating) return
    setAnimating(true)
    setSlideClass(direction === 'next' ? 'slide-out-left' : 'slide-out-right')
    setTimeout(() => {
      setAnimating(false)
      navigate(`/chapter/${targetId}`)
    }, 350)
  }

  const toggleBookmark = async (verseId) => {
    try {
      if (bookmarks.includes(verseId)) {
        await API.delete(`/bookmarks/${verseId}/remove/`)
        setBookmarks(bookmarks.filter(b => b !== verseId))
      } else {
        await API.post(`/bookmarks/${verseId}/add/`)
        setBookmarks([...bookmarks, verseId])
        await API.post(`/last-read/${verseId}/update/`)
      }
    } catch { console.error('Bookmark error') }
  }

  const markComplete = async () => {
    try {
      await API.post(`/progress/${id}/complete/`)
      setCompleted(true)
    } catch { console.error('Error') }
  }

  const unmarkComplete = async () => {
  try {
    await API.delete(`/progress/${id}/uncomplete/`)
    setCompleted(false)
  } catch { console.error('Error') }
}

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f0e8' }}>
      <div className="text-center">
        <div style={{ fontSize: '60px', marginBottom: '16px', animation: 'spin 3s linear infinite' }}>🕉️</div>
        <p style={{ color: '#4a7c59', fontSize: '14px', letterSpacing: '2px' }}>LOADING CHAPTER...</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f5f0e8', position: 'relative', overflow: 'hidden' }}>

      {/* Background */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(74,124,89,0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(139,94,60,0.08) 0%, transparent 50%)
        `,
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{ position: 'fixed', top: '8%', right: '4%', fontSize: '140px', opacity: 0.04, color: '#4a7c59', pointerEvents: 'none', zIndex: 0, fontFamily: 'serif' }}>ॐ</div>

      {/* Navbar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(74,124,89,0.15)',
        padding: '0 24px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 20px rgba(0,0,0,0.06)'
      }}>
        <button onClick={() => navigate('/dashboard')} style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '8px 16px', borderRadius: '99px',
          border: '1.5px solid #d1e8d6', background: 'white',
          color: '#4a7c59', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#4a7c59'; e.currentTarget.style.color = 'white' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#4a7c59' }}>
          ← Dashboard
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', overflow: 'hidden', boxShadow: '0 2px 8px rgba(74,124,89,0.3)' }}>
          <img src="/icons/manifest-icon-192.maskable.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span style={{ fontSize: '20px', fontWeight: '700', fontFamily: 'Crimson Text, serif', color: '#1a3d2a' }}>GitaPath</span>
        </div>

        <button onClick={() => navigate('/bookmarks')} style={{
          padding: '8px 16px', borderRadius: '99px',
          border: '1.5px solid #d1e8d6', background: 'white',
          color: '#4a7c59', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#4a7c59'; e.currentTarget.style.color = 'white' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#4a7c59' }}>
          🔖 Bookmarks
        </button>
      </nav>

      {/* Animated Content */}
      <div ref={contentRef} className={slideClass} style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 16px' }}>

          {/* Chapter Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1a3d2a, #2d5a3d, #4a7c59)',
            borderRadius: '28px', padding: '40px 32px', marginBottom: '24px',
            textAlign: 'center', color: 'white',
            boxShadow: '0 12px 40px rgba(74,124,89,0.35)',
            position: 'relative', overflow: 'hidden'
          }}>
            {/* Decorative */}
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '120px', opacity: 0.06, fontFamily: 'serif' }}>ॐ</div>
            <div style={{ position: 'absolute', bottom: '-10px', left: '-10px', fontSize: '80px', opacity: 0.06, fontFamily: 'serif' }}>🪷</div>

            <div style={{
              display: 'inline-block', padding: '4px 16px', borderRadius: '99px',
              background: 'rgba(255,255,255,0.12)', fontSize: '11px',
              letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px', color: 'rgba(255,255,255,0.7)'
            }}>
              Adhyaay {chapter?.number} of 18
            </div>

            <h1 style={{ fontFamily: 'Crimson Text, serif', fontSize: '36px', fontWeight: '700', marginBottom: '8px', position: 'relative' }}>
              {chapter?.name}
            </h1>
            <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '20px', opacity: 0.75, marginBottom: '12px' }}>
              {chapter?.sanskrit_name}
            </p>
            <p style={{ fontSize: '13px', opacity: 0.6, maxWidth: '500px', margin: '0 auto', lineHeight: '1.6' }}>
              {chapter?.description}
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
              <div style={{ padding: '6px 16px', borderRadius: '99px', background: 'rgba(255,255,255,0.12)', fontSize: '12px' }}>
                📖 {chapter?.total_verses} Shlokas
              </div>
              {completed && (
                <div style={{ padding: '6px 16px', borderRadius: '99px', background: 'rgba(110,231,183,0.2)', fontSize: '12px', color: '#6ee7b7' }}>
                  ✨ Completed
                </div>
              )}
            </div>
          </div>

          {/* Complete Button */}
          {!completed ? (
  <button onClick={markComplete} style={{
    width: '100%', padding: '14px', borderRadius: '16px',
    border: '2px dashed #a8c5a0', background: 'rgba(255,255,255,0.7)',
    color: '#2d5a3d', fontSize: '14px', fontWeight: '600',
    cursor: 'pointer', marginBottom: '24px', transition: 'all 0.2s',
    backdropFilter: 'blur(8px)'
  }}
  onMouseEnter={e => { e.currentTarget.style.background = '#eef4ec'; e.currentTarget.style.borderStyle = 'solid' }}
  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.7)'; e.currentTarget.style.borderStyle = 'dashed' }}>
    ✅ Is chapter ko complete mark karo
  </button>
) : (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 20px', borderRadius: '16px', marginBottom: '24px',
    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
    border: '1px solid #6ee7b7'
  }}>
    <span style={{ color: '#065f46', fontSize: '14px', fontWeight: '700' }}>
      🎉 Shabash! Ye chapter complete ho gaya!
    </span>
    <button onClick={unmarkComplete} style={{
      padding: '6px 14px', borderRadius: '10px', border: '1.5px solid #6ee7b7',
      background: 'white', color: '#065f46', fontSize: '12px',
      fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s'
    }}
    onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#dc2626' }}
    onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#065f46'; e.currentTarget.style.borderColor = '#6ee7b7' }}>
      ↩️ Undo
    </button>
  </div>
)}

          {/* Verses */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {chapter?.verses?.length > 0 ? chapter.verses.map((verse, i) => (
              <div key={verse.id}
                id={`verse-${verse.verse_number}`}
                className="fade-in"
                style={{
                  animationDelay: `${i * 30}ms`,
                  background: 'white',
                  borderRadius: '20px', overflow: 'hidden',
                  border: '1px solid #e8ede5',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 32px rgba(74,124,89,0.12)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.05)'}>

                {/* Verse Header */}
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 20px',
                  background: 'linear-gradient(135deg, #f7faf8, #f0f7f2)',
                  borderBottom: '1px solid #e8ede5'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '10px',
                      background: 'linear-gradient(135deg, #4a7c59, #6aab7d)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontSize: '12px', fontWeight: '800'
                    }}>
                      {verse.verse_number}
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#2d5a3d' }}>
                      Shloka {verse.verse_number}
                    </span>
                  </div>
                  <button onClick={() => toggleBookmark(verse.id)} style={{
                    background: bookmarks.includes(verse.id) ? '#eef4ec' : 'transparent',
                    border: bookmarks.includes(verse.id) ? '1.5px solid #a8c5a0' : '1.5px solid #e8ede5',
                    borderRadius: '10px', padding: '6px 12px', cursor: 'pointer',
                    fontSize: '16px', transition: 'all 0.2s',
                    transform: bookmarks.includes(verse.id) ? 'scale(1.05)' : 'scale(1)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={e => e.currentTarget.style.transform = bookmarks.includes(verse.id) ? 'scale(1.05)' : 'scale(1)'}>
                    {bookmarks.includes(verse.id) ? '🔖' : '🤍'}
                  </button>
                </div>

                {/* Content */}
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

                  {/* Sanskrit */}
                  <div style={{ background: '#fffbf0', border: '1px solid #fde68a', borderRadius: '14px', padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '14px' }}>🪷</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#92400e', letterSpacing: '2px', textTransform: 'uppercase' }}>Sanskrit</span>
                    </div>
                    <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '17px', color: '#1c1c1c', lineHeight: '1.9', margin: 0 }}>
                      {verse.sanskrit}
                    </p>
                  </div>

                  {/* Hindi */}
                  <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '14px', padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '14px' }}>🇮🇳</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#1e40af', letterSpacing: '2px', textTransform: 'uppercase' }}>Hindi अर्थ</span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#1e3a5f', lineHeight: '1.7', margin: 0 }}>{verse.hindi}</p>
                  </div>

                  
                  {/* English */}
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '14px' }}>🌍</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#14532d', letterSpacing: '2px', textTransform: 'uppercase' }}>English</span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#166534', lineHeight: '1.7', margin: 0 }}>{verse.english}</p>
                  </div>

                </div>
              </div>
            )) : (
              <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📖</div>
                <p style={{ color: '#6b7c6e' }}>Verses abhi add nahi hue hain.</p>
              </div>
            )}
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '32px', marginBottom: '32px' }}>
            {chapter?.number > 1 && (
              <button onClick={() => navigateChapter(chapter.number - 1, 'prev')}
                disabled={animating}
                style={{
                  flex: 1, padding: '16px', borderRadius: '16px', fontWeight: '700',
                  fontSize: '14px', cursor: 'pointer', transition: 'all 0.3s',
                  background: 'white', color: '#2d5a3d',
                  border: '2px solid #d1e8d6',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(74,124,89,0.2)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)' }}>
                ← Pichla Adhyaay {chapter.number - 1}
              </button>
            )}
            {chapter?.number < 18 && (
              <button onClick={() => navigateChapter(chapter.number + 1, 'next')}
                disabled={animating}
                style={{
                  flex: 1, padding: '16px', borderRadius: '16px', fontWeight: '700',
                  fontSize: '14px', cursor: 'pointer', transition: 'all 0.3s',
                  background: 'linear-gradient(135deg, #1a3d2a, #4a7c59)',
                  color: 'white', border: 'none',
                  boxShadow: '0 4px 16px rgba(74,124,89,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(74,124,89,0.45)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(74,124,89,0.35)' }}>
                Agla Adhyaay {chapter.number + 1} →
              </button>
            )}
          </div>

          {/* Quote footer */}
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '16px', color: '#8b5e3c', fontStyle: 'italic' }}>
              🙏 "Yogah karmasu kaushalam" — Gita 2.50
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}