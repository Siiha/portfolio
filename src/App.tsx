
import './App.css'
import AboutMe from './components/AboutMe'
import FindMeList from './components/FindMe'
import Projects from './components/Projects/Projects'
function App() {
  return (
    <>
    <h1>Siina Hakala</h1>
    <AboutMe />
    <FindMeList />
    <Projects projects={[]} />
    </>
  )
}

export default App
