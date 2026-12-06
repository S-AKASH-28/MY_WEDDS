
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import TeamVerification from './pages/TeamVerification'
import ExploreTeams from './pages/ExploreTeams'
import TeamProfile from './pages/TeamProfile'
import ClientDashboard from './pages/ClientDashboard'
import MyBookings from './pages/MyBookings'
import FavouriteTeams from './pages/FavouriteTeams'
import { FavouriteProvider } from './context/FavouriteContext'
import Messages from './pages/Messages'
import MyProfile from './pages/MyProfile'
import TeamDashboard from './pages/TeamDashboard'
import TeamBusinessProfile from './pages/TeamBusinessProfile'
import TeamServices from './pages/TeamServices'
import TeamGallery from './pages/TeamGallery'
import TeamBookings from './pages/TeamBookings'
import TeamMessages from './pages/TeamMessages'
import TeamReviews from './pages/TeamReviews'
import AdminUsers from './pages/AdminUsers'
import ProtectedRoute from './components/ProtectedRoute'
import AdminBookings from './pages/AdminBookings'

function App() {
  return (
    <FavouriteProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/explore-teams" element={<ExploreTeams />} />
          <Route path="/team/:id" element={<TeamProfile />} />

          {/* Admin Pages */}
<Route path="/admin/login" element={<AdminLogin />} />

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/verifications"
  element={
    <ProtectedRoute allowedRole="admin">
      <TeamVerification />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/users"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminUsers />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/bookings"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminBookings />
    </ProtectedRoute>
  }
/>

          {/* Client Pages */}
          <Route
            path="/client-dashboard"
            element={
              <ProtectedRoute allowedRole="client">
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute allowedRole="client">
                <MyBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favourite-teams"
            element={
              <ProtectedRoute allowedRole="client">
                <FavouriteTeams />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <ProtectedRoute allowedRole="client">
                <Messages />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-profile"
            element={
              <ProtectedRoute allowedRole="client">
                <MyProfile />
              </ProtectedRoute>
            }
          />

          {/* Event Team Pages */}
          <Route
            path="/team-dashboard"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-profile"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamBusinessProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-services"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamServices />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-gallery"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamGallery />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-bookings"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-messages"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamMessages />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-reviews"
            element={
              <ProtectedRoute allowedRole="team">
                <TeamReviews />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </FavouriteProvider>
  )
}

export default App
