
import './App.css'
import AboutMe from './components/AboutMe'
import FindMeList from './components/FindMe'
import Projects from './components/Projects'
function App() {
  return (
    <>
    <h1>Siina Hakala</h1>
    <AboutMe />
    <FindMeList />
    <Projects projects={[
      {
        title: 'RSP',
        description: 'A simple rock-scissors-paper game. In which no randomness has been used.',
        repository: 'https://github.com/siiha/RSP',
      },
    ]} />
    </>
  )
}

export default App
