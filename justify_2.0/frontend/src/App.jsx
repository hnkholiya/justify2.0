import { Routes, Route } from 'react-router-dom'
import Cursor from './components/Cursor'
import Welcome from './pages/Welcome'
import Generator from './pages/Generator'

export default function App() {
  return (
    <>
      <Cursor />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/generator" element={<Generator />} />
      </Routes>
    </>
  )
}
