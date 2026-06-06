import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import UserDetail from './pages/UserDetail'
import NotFound from './pages/NotFound'

function Navbar(){
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">MyApp</h1>
      <div className="flex gap-6">
        <NavLink to="/" className={({isActive}) => isActive ? "text-white font-bold border-b-2 border-white" : "text-slate-300"}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "text-white font-bold border-b-2 border-white" : "text-slate-300"}>About</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "text-white font-bold border-b-2 border-white" : "text-slate-300"}>Contact</NavLink>
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/users/:id" element={<UserDetail/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App