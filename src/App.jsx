import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Sidebar, GuidesOverlay } from './components'
import Subscribers from './pages/Subscribers'
import Plans from './pages/Plans'
import Admin from './pages/Admin'
import './App.css'

function App() {
  const [guidesOpen, setGuidesOpen] = useState(false)
  return (
    <div className="app">
      <Sidebar onOpenGuides={() => setGuidesOpen(true)} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Subscribers />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <GuidesOverlay isOpen={guidesOpen} onClose={() => setGuidesOpen(false)} />
    </div>
  )
}

export default App
