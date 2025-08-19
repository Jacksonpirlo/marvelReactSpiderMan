import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Home from './components/Pages/Home'
import Comics from './components/Pages/Comics'
import Games from './components/Pages/Games'
import News from './components/Pages/News'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Comics' element={<Comics/>}/>
        <Route path='/Games' element={<Games/>}/>
        <Route path='/News' element={<News/>}/>
      </Routes>
    </Router>
  </StrictMode>
)
