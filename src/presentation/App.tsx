import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage/HomePage'
import RecordPage from './pages/RecordPage/RecordPage'
import ColumnPage from './pages/ColumnPage/ColumnPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/record" element={<RecordPage />} />
        <Route path="/column" element={<ColumnPage />} />
      </Routes>
    </Layout>
  )
}

export default App

