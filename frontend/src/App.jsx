
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import TeamVerification from './pages/TeamVerification'
import ExploreTeams from './pages/ExploreTeams'
import TeamProfile from './pages/TeamProfile';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/verifications" element={<TeamVerification />} />
        <Route path="/explore-teams" element={<ExploreTeams />} />
        <Route path="/team/:id" element={<TeamProfile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
