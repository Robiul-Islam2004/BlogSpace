import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Header from './components/Header'
import BlogDetails from './components/BlogDetails'
import SearchPage from './components/SearchPage'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/blog' element={<Blog/>} />
        <Route path='/blog/posts/:id' element={<BlogDetails/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/search' element={<SearchPage/>} />
      </Routes>
    </Router>
  )
}

export default App