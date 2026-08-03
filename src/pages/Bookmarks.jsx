import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

export default function Bookmarks() {
  const navigate = useNavigate()
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/bookmarks/')
      .then(res => setBookmarks(res.data))
      .catch(() => console.error('Error'))
      .finally(() => setLoading(false))
  }, [])

  const removeBookmark = async (verseId) => {
    await API.delete(`/bookmarks/${verseId}/remove/`)
    setBookmarks(bookmarks.filter(b => b.verse.id !== verseId))
  }

  const openVerse = (bookmark) => {
    const chapterNum = bookmark.verse.chapter_number
    const verseNum = bookmark.verse.verse_number
    navigate(`/chapter/${chapterNum}?verse=${verseNum}`)
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f0e8' }}>
      <div className="text-center">
        <div style={{ fontSize: '60px', marginBottom: '16px', animation: 'spin 3s linear infinite' }}>🕉️</div>
        <p style={{ color: '#4a7c59', fontSize: '14px', letterSpacing: '2px' }}>LOADING BOOKMARKS...</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f5f0e8', position: 'relative', overflow: 'hidden' }}>

      {/* Background */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(74,124,89,0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(139,94,60,0.08) 0%, transparent 50%)`,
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

        <div style={{
          padding: '8px 16px', borderRadius: '99px',
          background: '#eef4ec', border: '1px solid #d1e8d6',
          fontSize: '13px', fontWeight: '600', color: '#4a7c59'
        }}>
          🔖 {bookmarks.length} saved
        </div>
      </nav>

      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 16px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }} className="fade-in">
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '80px', height: '80px', borderRadius: '24px',
            background: 'linear-gradient(135deg, #1a3d2a, #4a7c59)',
            fontSize: '36px', marginBottom: '16px',
            boxShadow: '0 8px 24px rgba(74,124,89,0.3)'
          }}>🔖</div>
          <h1 style={{ fontFamily: 'Crimson Text, serif', fontSize: '36px', fontWeight: '700', color: '#1a3d2a', marginBottom: '8px' }}>
            Tere Bookmarks
          </h1>
          <p style={{ color: '#6b7c6e', fontSize: '14px' }}>
            Click karo kisi bhi shloka pe — seedha wahan pahunch jaoge 🙏
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="fade-in" style={{
            background: 'white', borderRadius: '24px', padding: '60px',
            textAlign: 'center', border: '1px solid #e8ede5',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📖</div>
            <p style={{ fontSize: '18px', fontWeight: '600', color: '#2d5a3d', marginBottom: '8px', fontFamily: 'Crimson Text, serif' }}>
              Abhi koi bookmark nahi hai
            </p>
            <p style={{ fontSize: '13px', color: '#6b7c6e', marginBottom: '28px' }}>
              Padhte waqt 🔖 dabaao — woh shloka yahan save ho jayega
            </p>
            <button onClick={() => navigate('/dashboard')} style={{
              padding: '12px 28px', borderRadius: '99px', border: 'none',
              background: 'linear-gradient(135deg, #2d5a3d, #4a7c59)',
              color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(74,124,89,0.3)', transition: 'all 0.2s'
            }}>
              Padhna shuru karo 🙏
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookmarks.map((bookmark, i) => (
              <div key={bookmark.id} className="fade-in"
                style={{
                  animationDelay: `${i * 50}ms`,
                  background: 'white', borderRadius: '20px', overflow: 'hidden',
                  border: '1px solid #e8ede5',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 32px rgba(74,124,89,0.12)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.05)'}>

                {/* Header */}
                <div onClick={() => openVerse(bookmark)}
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 20px', cursor: 'pointer',
                    background: 'linear-gradient(135deg, #f7faf8, #f0f7f2)',
                    borderBottom: '1px solid #e8ede5', transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#eef4ec'}
                  onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg, #f7faf8, #f0f7f2)'}>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      padding: '4px 12px', borderRadius: '99px',
                      background: 'linear-gradient(135deg, #2d5a3d, #4a7c59)',
                      color: 'white', fontSize: '11px', fontWeight: '700'
                    }}>
                      Ch {bookmark.verse.chapter_number} • Shloka {bookmark.verse.verse_number}
                    </div>
                    <span style={{ fontSize: '12px', color: '#4a7c59', fontWeight: '500' }}>
                      Tap to open →
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#9ca8a0' }}>
                      {new Date(bookmark.bookmarked_at).toLocaleDateString('en-IN')}
                    </span>
                    <button onClick={(e) => { e.stopPropagation(); removeBookmark(bookmark.verse.id) }}
                      style={{
                        padding: '5px 12px', borderRadius: '8px', border: 'none',
                        background: '#fef2f2', color: '#dc2626',
                        fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = 'white' }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.color = '#dc2626' }}>
                      🗑️ Remove
                    </button>
                  </div>
                </div>

                {/* Verse content */}
                <div onClick={() => openVerse(bookmark)} style={{ padding: '20px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ background: '#fffbf0', border: '1px solid #fde68a', borderRadius: '12px', padding: '14px' }}>
                    <div style={{ fontSize: '10px', fontWeight: '700', color: '#92400e', letterSpacing: '2px', marginBottom: '8px' }}>🪷 SANSKRIT</div>
                    <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '16px', color: '#1c1c1c', lineHeight: '1.8', margin: 0 }}>
                      {bookmark.verse.sanskrit}
                    </p>
                  </div>
                  <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '14px' }}>
                    <div style={{ fontSize: '10px', fontWeight: '700', color: '#1e40af', letterSpacing: '2px', marginBottom: '8px' }}>🇮🇳 HINDI</div>
                    <p style={{ fontSize: '13px', color: '#1e3a5f', lineHeight: '1.6', margin: 0 }}>{bookmark.verse.hindi}</p>
                  </div>
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '14px' }}>
                    <div style={{ fontSize: '10px', fontWeight: '700', color: '#14532d', letterSpacing: '2px', marginBottom: '8px' }}>🌍 ENGLISH</div>
                    <p style={{ fontSize: '13px', color: '#166534', lineHeight: '1.6', margin: 0 }}>{bookmark.verse.english}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: '40px', padding: '20px' }}>
          <p style={{ fontFamily: 'Crimson Text, serif', fontSize: '16px', color: '#8b5e3c', fontStyle: 'italic' }}>
            🙏 "Karmanye vadhikaraste ma phaleshu kadachana" — Gita 2.47
          </p>
        </div>
      </div>
    </div>
  )
}