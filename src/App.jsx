import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import MoodPage from './pages/Moodpage'
import GenrePage from './pages/GenrePage'
import { Analytics } from "@vercel/analytics/react"

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path ="/" element={<Home/>}/>
      <Route path="/mood" element={<MoodPage />} />
      <Route path="/genre" element={<GenrePage />} />
    </Routes><Analytics />
    </BrowserRouter>
    
  )
}

export default App