import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BookCard from '../components/BookCard'

const API_URL = import.meta.env.VITE_API_URL

const moods = [
'sad', 'dark', 'hopeful', 'romantic', 'melancholic', 'cozy', 'reflective',
'emotional', 'tense', 'philosophical', 'atmospheric', 'dreamy', 'haunting',
'eerie', 'empowering', 'funny', 'quirky', 'epic', 'bittersweet', 'warm',
'lighthearted', 'devastating', 'adventurous', 'magical', 'gripping', 'heavy',
'satirical', 'unsettling', 'quiet', 'introspective', 'witty', 'bleak',
'decadent', 'passionate', 'rebellious', 'nostalgic', 'inspirational', 'exciting'
]

const moodEmojis = {
sad: '😢',
dark: '🖤',
hopeful: '🌱',
romantic: '💕',
melancholic: '🌧️',
cozy: '🍵',
reflective: '🪞',
emotional: '💔',
tense: '😬',
philosophical: '🤔',
atmospheric: '🌫️',
dreamy: '☁️',
haunting: '👻',
eerie: '🕯️',
empowering: '💪',
funny: '😂',
quirky: '🦄',
epic: '⚔️',
bittersweet: '🍋',
warm: '☀️',
lighthearted: '🌸',
devastating: '💀',
adventurous: '🗺️',
magical: '✨',
gripping: '😮',
heavy: '🪨',
satirical: '🎭',
unsettling: '😰',
quiet: '🤫',
introspective: '🧘',
witty: '😏',
bleak: '🌑',
decadent: '🍷',
passionate: '🔥',
rebellious: '✊',
nostalgic: '📷',
inspirational: '🌟',
exciting: '🎉'
}

function MoodPage() {
const [selectedMood, setSelectedMood] = useState(null)
const [book, setBook] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

const navigate = useNavigate()

const fetchBook = (mood) => {
  setSelectedMood(mood)
  setLoading(true)
  setBook(null)
  setError(null)

  fetch(`${API_URL}/api/books/mood/${mood}`)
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
        setError('No book found for this mood 😔')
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
    🌙 How are you feeling?
  </h1>

  <p
    style={{
      textAlign: 'center',
      color: '#7a5c3a',
      marginBottom: '2rem'
    }}
  >
    Pick a mood and we'll find your perfect book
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
    {moods.map((mood) => (
      <button
        key={mood}
        onClick={() => fetchBook(mood)}
        style={{
          background:
            selectedMood === mood ? '#5c3c1e' : '#fffaf4',
          color:
            selectedMood === mood ? '#fffaf4' : '#3b2f2f',
          border: '1px solid #e8d5b7',
          borderRadius: '20px',
          padding: '0.5rem 1.1rem',
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.15s'
        }}
      >
        {moodEmojis[mood]} {mood}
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

export default MoodPage
