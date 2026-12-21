import { Routes, Route } from 'react-router-dom'
import ScoreboardApp from './scoreboard/App'
import MemeApp from './meme-generator/App'
import ScoreContxApp from './scoreboard_wContextApi/App'
import Home from './home/Home'
import Seo from './seo/Seo'
import './App.css'

function App() {
  return (
    <>
      <Seo />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/meme-generator' element={<MemeApp />} />
        <Route path='/scoreboard' element={<ScoreboardApp />} />
        <Route path='/scoreboard2' element={<ScoreContxApp />} />
      </Routes>
    </>
  )
}

export default App
