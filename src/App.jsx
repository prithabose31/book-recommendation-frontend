import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import MoodPage from './pages/Moodpage'
import GenrePage from './pages/GenrePage'

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path ="/" element={<Home/>}/>
      <Route path="/mood" element={<MoodPage />} />
      <Route path="/genre" element={<GenrePage />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App