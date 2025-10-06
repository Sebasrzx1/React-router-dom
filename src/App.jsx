import { Routes, Route, Link } from 'react-router-dom'

import About from './About'
import Home from './Home'

function App() {
  return (
    <div>
      <h1>Mi App con React Router</h1>
      <nav>
        <Link to="/">Inicio</Link>| 
        <Link to="/About">About</Link>| 
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
