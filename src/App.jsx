import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Ecommerc from './pages/ecommerc.jsx'
import Detail from './pages/Detail.jsx'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Ecommerc />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </Router>
  )
}

export default App
