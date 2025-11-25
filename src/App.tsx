import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import Home from './pages/Home'
import UserDetail from './pages/UserDetail'

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <nav style={{ padding: '20px', borderBottom: '1px solid #ccc', backgroundColor: '#f5f5f5' }}>
          <Link 
            to="/" 
            style={{ 
              textDecoration: 'none', 
              color: 'blue', 
              fontSize: '18px',
              fontWeight: 'bold'
            }}
          >
            Home
          </Link>
        </nav>
        <main style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/user/:userId" element={<UserDetail />} />
          </Routes>
        </main>
      </Router>
    </Provider>
  )
}

export default App