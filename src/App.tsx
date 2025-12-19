import './App.sass'
import type { ReactElement } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import VoiceRecorder from './components/VoiceRecorder'

function App(): ReactElement {
  return (
    <BrowserRouter basename="/game">
      <main className="app-container">
        <Routes>
          <Route path="/" element={<VoiceRecorder />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
