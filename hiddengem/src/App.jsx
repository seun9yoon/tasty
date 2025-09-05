import './App.css'
import NavBar from './components/Navbar'
import { Main } from './pages/Main'

function App() {

  return (
    <div className="flex flex-col w-screen h-full bg-blue-200 gap-3">
      <div className="shrink-0">
        <NavBar />
        <Main/>
      </div>
    </div>
  )
}

export default App
