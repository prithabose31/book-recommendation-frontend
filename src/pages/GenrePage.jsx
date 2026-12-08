import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BookCard from '../components/BookCard'

const API_URL = import.meta.env.VITE_API_URL

const genres = [
'fiction', 'classic', 'romance', 'dystopian', 'thriller', 'mystery',
'fantasy', 'science-fiction', 'horror', 'gothic', 'historical', 'adventure',
'coming-of-age', 'literary', 'magical-realism', 'comedy', 'war',
'young-adult', 'drama', 'mythology', 'philosophy', 'satire'
]

const genreEmojis = {
fiction: '📝',
classic: '🏛️',
romance: '💌',
dystopian: '🏚️',
thriller: '🔪',
mystery: '🔍',
fantasy: '🧙',
'science-fiction': '🚀',
horror: '👹',
gothic: '🦇',
historical: '📜',
adventure: '🗺️',
'coming-of-age': '🌻',
literary: '✒️',
'magical-realism': '🌀',
comedy: '😄',
war: '⚔️',
'young-adult': '🎒',
drama: '🎭',
mythology: '⚡',
philosophy: '💭',
satire: '🃏'
}

function GenrePage() {
const [selectedGenre, setSelectedGenre] = useState(null)
const [book, setBook] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

const navigate = useNavigate()

const fetchBook = (genre) => {
  setSelectedGenre(genre)
  setLoading(true)
  setBook(null)
  setError(null)

  fetch(`${API_URL}/api/books/genre/${genre}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error('Request failed')
      }

      return res.json()
    })
    .then((data) => {
      if (data.IsSuccess) {
        setBook(data.Data)
      } else {
        setError('No book found for this genre 😔')
      }

      setLoading(false)
    })
    .catch(() => {
      setError('Could not connect to the server 😔')
      setLoading(false)
    })
}

return (
<div
style={{
minHeight: '100vh',
padding: '2rem',
maxWidth: '800px',
margin: '0 auto'
}}
>
<button
onClick={() => navigate('/')}
style={{
background: 'none',
border: 'none',
color: '#7a5c3a',
fontSize: '1rem',
cursor: 'pointer',
marginBottom: '1rem'
}}
>
← Back </button>

```
  <h1
    style={{
      textAlign: 'center',
      fontSize: '2rem',
      marginBottom: '0.5rem'
    }}
  >
    📖 Pick a Genre
  </h1>

  <p
    style={{
      textAlign: 'center',
      color: '#7a5c3a',
      marginBottom: '2rem'
    }}
  >
    Choose a genre and we'll find you a great read
  </p>

  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.6rem',
      justifyContent: 'center',
      marginBottom: '2rem'
    }}
  >
    {genres.map((genre) => (
      <button
        key={genre}
        onClick={() => fetchBook(genre)}
        style={{
          background:
            selectedGenre === genre ? '#5c3c1e' : '#fffaf4',
          color:
            selectedGenre === genre ? '#fffaf4' : '#3b2f2f',
          border: '1px solid #e8d5b7',
          borderRadius: '20px',
          padding: '0.5rem 1.1rem',
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.15s'
        }}
      >
        {genreEmojis[genre]} {genre}
      </button>
    ))}
  </div>

  {loading && (
    <p style={{ textAlign: 'center', color: '#7a5c3a' }}>
      Finding your book... 📖
    </p>
  )}

  {error && (
    <p style={{ textAlign: 'center', color: '#c0392b' }}>
      {error}
    </p>
  )}

  {book && <BookCard book={book} />}
</div>
)
}

export default GenrePage
