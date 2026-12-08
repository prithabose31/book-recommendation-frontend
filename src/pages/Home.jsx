import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
      <h1 style={{ fontSize: '3rem', color: '#3b2f2f', marginBottom: '0.5rem' }}>
        Bookstagram
      </h1>
      <p style={{ color: '#7a5c3a', fontSize: '1.1rem', marginBottom: '3rem' }}>
        Find your next favourite book
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={() => navigate('/mood')} style={{
          background: '#5c3c1e',
          color: '#fffaf4',
          border: 'none',
          borderRadius: '12px',
          padding: '1rem 2.5rem',
          fontSize: '1.1rem',
          fontFamily: 'Playfair Display, serif',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(92,60,30,0.2)',
          transition: 'transform 0.1s',
        }}
          onMouseOver={e => e.target.style.transform = 'scale(1.04)'}
          onMouseOut={e => e.target.style.transform = 'scale(1)'}
        >
          🌙 Find by Mood
        </button>

        <button onClick={() => navigate('/genre')} style={{
          background: '#a0856a',
          color: '#fffaf4',
          border: 'none',
          borderRadius: '12px',
          padding: '1rem 2.5rem',
          fontSize: '1.1rem',
          fontFamily: 'Playfair Display, serif',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(92,60,30,0.2)',
          transition: 'transform 0.1s',
        }}
          onMouseOver={e => e.target.style.transform = 'scale(1.04)'}
          onMouseOut={e => e.target.style.transform = 'scale(1)'}
        >
          📖 Find by Genre
        </button>
      </div>
    </div>
  )
}

export default Home