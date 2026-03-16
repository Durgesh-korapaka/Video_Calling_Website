import React from 'react'
import { Routes, Route } from 'react-router-dom'   // <-- add this
import Home from './pages/Home'
import VideoRoom from './pages/VideoRoom'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/room/:roomId" element={<VideoRoom />} />
      </Routes>
    </div>
  )
}

export default App