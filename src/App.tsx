
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Home from './pages/home';
import About from './pages/AboutMe';

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App
