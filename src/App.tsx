
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Home from './pages/home';
import About from './pages/AboutMe';
import Education from './pages/Education';
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="education" element={<Education />} />
      </Routes>
    </Router>
  );
}

export default App
