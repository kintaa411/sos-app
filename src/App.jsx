import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Emergency from './pages/Emergency'
import Contacts from './pages/Contacts'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App