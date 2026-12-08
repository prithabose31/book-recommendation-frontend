function BookCard({ book }) {
  const stars = '⭐'.repeat(Math.round(book.Rating))

  return (
    <div style={{
      background: '#fffaf4',
      border: '1px solid #e8d5b7',
      borderRadius: '16px',
      padding: '2rem',
      maxWidth: '480px',
      margin: '2rem auto',
      boxShadow: '0 4px 24px rgba(92,60,30,0.10)',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📖</div>
      <h2 style={{ fontSize: '1.6rem', color: '#3b2f2f', marginBottom: '0.3rem' }}>
        {book.BookName}
      </h2>
      <p style={{ color: '#7a5c3a', fontSize: '1rem', marginBottom: '0.2rem' }}>
        by {book.AuthorName}
      </p>
      <p style={{ color: '#a0856a', fontSize: '0.9rem', marginBottom: '0.8rem' }}>
        {book.ReleaseYear}
      </p>
      <p style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>{stars}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center', marginBottom: '0.5rem' }}>
        {book.Genres.split(',').map(g => (
          <span key={g} style={{
            background: '#e8d5b7',
            color: '#5c3c1e',
            borderRadius: '20px',
            padding: '0.2rem 0.8rem',
            fontSize: '0.8rem'
          }}>{g}</span>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
        {book.Moods.split(',').map(m => (
          <span key={m} style={{
            background: '#f5e6d0',
            color: '#7a5c3a',
            borderRadius: '20px',
            padding: '0.2rem 0.8rem',
            fontSize: '0.8rem'
          }}>{m}</span>
        ))}
      </div>
    </div>
  )
}

export default BookCard