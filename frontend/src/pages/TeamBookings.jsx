import { useState } from 'react';
import { Link } from 'react-router-dom';
import './TeamBookings.css';

function TeamBookings() {
  
const [bookings, setBookings] = useState(() => {
  const savedRequests = JSON.parse(
    localStorage.getItem('myWeddsBookingRequests') || '[]'
  );

  // This demo dashboard represents Rose Events (team ID 1).
  const teamRequests = savedRequests
    .filter(request => request.teamId === 1)
    .map(request => ({
      id: request.id,
      client: 'New Client',
      event: request.eventType,
      date: new Date(request.eventDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      location: request.eventLocation,
      guests: request.guests,
      budget: `₹${Number(request.budget).toLocaleString('en-IN')}`,
      service: 'New Booking Enquiry',
      message: request.requirements || 'No additional requirements provided.',
      status: request.status
    }));

  return [
    {
      id: 1,
      client: 'Anjali Menon',
      event: 'Wedding',
      date: '20 December 2026',
      location: 'Kochi',
      guests: 350,
      budget: '₹2,00,000',
      service: 'Wedding Decoration',
      message: 'We are looking for elegant floral decorations.',
      status: 'Pending'
    },
    {
      id: 2,
      client: 'Rahul Nair',
      event: 'Engagement',
      date: '5 January 2027',
      location: 'Thrissur',
      guests: 150,
      budget: '₹80,000',
      service: 'Engagement Decoration',
      message: 'We need a beautiful stage setup.',
      status: 'Pending'
    },
    {
      id: 3,
      client: 'Sneha Thomas',
      event: 'Reception',
      date: '15 November 2026',
      location: 'Kozhikode',
      guests: 500,
      budget: '₹1,50,000',
      service: 'Complete Event Planning',
      message: 'Looking for complete reception arrangements.',
      status: 'Accepted'
    },
    ...teamRequests
  ];
});


  const updateStatus = (id, newStatus) => {
  setBookings(current => {
    const updatedBookings = current.map(booking =>
      booking.id === id
        ? { ...booking, status: newStatus }
        : booking
    );

    const savedRequests = JSON.parse(
      localStorage.getItem('myWeddsBookingRequests') || '[]'
    );

    const updatedRequests = savedRequests.map(request =>
      request.id === id
        ? { ...request, status: newStatus }
        : request
    );

    localStorage.setItem(
      'myWeddsBookingRequests',
      JSON.stringify(updatedRequests)
    );

    return updatedBookings;
  });
};

  const pendingCount = bookings.filter(
    booking => booking.status === 'Pending'
  ).length;

  const acceptedCount = bookings.filter(
    booking => booking.status === 'Accepted'
  ).length;

  const rejectedCount = bookings.filter(
    booking => booking.status === 'Rejected'
  ).length;

  return (
    <div className="team-bookings-page">

      <nav className="team-bookings-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-services">Services</Link>
          <Link to="/team-gallery">Gallery</Link>
        </div>
      </nav>

      <main className="team-bookings-main">

        <div className="team-bookings-heading">
          <p>MANAGE YOUR CLIENT ENQUIRIES</p>
          <h1>Booking Requests</h1>
          <span>Review event details and manage incoming booking requests.</span>
        </div>

        <div className="booking-summary">

          <div className="booking-summary-card">
            <span>Total Requests</span>
            <h2>{bookings.length}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Accepted</span>
            <h2>{acceptedCount}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Rejected</span>
            <h2>{rejectedCount}</h2>
          </div>

        </div>

        <section className="booking-requests-section">

          <h2>Incoming Requests</h2>

          {bookings.length > 0 ? (
            <div className="booking-requests-list">

              {bookings.map(booking => (
                <div className="booking-request-card" key={booking.id}>

                  <div className="booking-request-top">

                    <div>
                      <span className="booking-event-label">
                        {booking.event}
                      </span>

                      <h3>{booking.client}</h3>
                      <p>{booking.service}</p>
                    </div>

                    <span className={`booking-status ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>

                  </div>

                  <div className="booking-details-grid">

                    <div>
                      <span>Event Date</span>
                      <strong>{booking.date}</strong>
                    </div>

                    <div>
                      <span>Location</span>
                      <strong>{booking.location}</strong>
                    </div>

                    <div>
                      <span>Expected Guests</span>
                      <strong>{booking.guests}</strong>
                    </div>

                    <div>
                      <span>Client Budget</span>
                      <strong>{booking.budget}</strong>
                    </div>

                  </div>

                  <div className="booking-client-message">
                    <span>Client Message</span>
                    <p>{booking.message}</p>
                  </div>

                  {booking.status === 'Pending' && (
                    <div className="booking-actions">

                      <button
                        className="booking-accept-button"
                        onClick={() => updateStatus(booking.id, 'Accepted')}
                      >
                        Accept Request
                      </button>

                      <button
                        className="booking-reject-button"
                        onClick={() => updateStatus(booking.id, 'Rejected')}
                      >
                        Reject Request
                      </button>

                    </div>
                  )}

                </div>
              ))}

            </div>
          ) : (
            <div className="empty-booking-requests">
              <h3>No booking requests yet</h3>
              <p>New client enquiries will appear here.</p>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default TeamBookings;