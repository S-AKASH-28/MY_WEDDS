
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import TeamVerification from './pages/TeamVerification'
import ExploreTeams from './pages/ExploreTeams'
import TeamProfile from './pages/TeamProfile';
import ClientDashboard from './pages/ClientDashboard';
import MyBookings from './pages/MyBookings';
import FavouriteTeams from './pages/FavouriteTeams';
import { FavouriteProvider } from './context/FavouriteContext';
import Messages from './pages/Messages';
import MyProfile from './pages/MyProfile';
import TeamDashboard from './pages/TeamDashboard';
import TeamBusinessProfile from './pages/TeamBusinessProfile';
import TeamServices from './pages/TeamServices';
import TeamGallery from './pages/TeamGallery';
import TeamBookings from './pages/TeamBookings';
import TeamMessages from './pages/TeamMessages';
import TeamReviews from './pages/TeamReviews';

function App() {
  return (
    <FavouriteProvider>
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
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/favourite-teams" element={<FavouriteTeams />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/team-dashboard" element={<TeamDashboard />} />
        <Route path="/team-profile" element={<TeamBusinessProfile />} />
        <Route path="/team-services" element={<TeamServices />} />
        <Route path="/team-gallery" element={<TeamGallery />} />
        <Route path="/team-bookings" element={<TeamBookings />} />
        <Route path="/team-messages" element={<TeamMessages />} />
        <Route path="/team-reviews" element={<TeamReviews />} />
      </Routes>
    </BrowserRouter>
    </FavouriteProvider>
  )
}

export default App
