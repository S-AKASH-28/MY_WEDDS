
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function MyBookings() {
  const [newBookings, setNewBookings] = useState([]);

  useEffect(() => {
    const loadBookings = () => {
      const savedRequests = JSON.parse(
        localStorage.getItem('myWeddsBookingRequests') || '[]'
      );

      const clientBookings = savedRequests.map(request => ({
        id: request.id,
        team: request.teamName,
        service: 'New Booking Enquiry',
        date: new Date(request.eventDate).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }),
        price: Number(request.budget),
        status:
          request.status === 'Accepted'
            ? 'Confirmed'
            : request.status,
      }));

      setNewBookings(clientBookings);
    };

    loadBookings();

    window.addEventListener('focus', loadBookings);

    return () => {
      window.removeEventListener('focus', loadBookings);
    };
  }, []);
  const sampleBookings = [
    {
      id: 1,
      team: 'Rose Events',
      service: 'Wedding Decoration',
      date: '15 February 2027',
      price: 25000,
      status: 'Confirmed',
    },
    {
      id: 2,
      team: 'Dream Weddings',
      service: 'Wedding Photography',
      date: '15 February 2027',
      price: 18000,
      status: 'Pending',
    },
    {
      id: 3,
      team: 'Golden Moments',
      service: 'Wedding Catering',
      date: '20 March 2027',
      price: 35000,
      status: 'Completed',
    },
    {
      id: 4,
      team: 'Blissful Celebrations',
      service: 'Event Planning',
      date: '10 April 2027',
      price: 40000,
      status: 'Rejected',
    },
  ];
  const bookings = [...newBookings, ...sampleBookings];

  return (
    <div className="my-bookings-page">

      <nav className="bookings-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/client-dashboard">Dashboard</Link>
          <Link to="/explore-teams">Explore Teams</Link>
        </div>
      </nav>

      <main className="bookings-main">

        <div className="bookings-heading">
          <p>YOUR EVENT JOURNEY</p>
          <h1>My Bookings</h1>
          <span>Keep track of your event team requests and bookings.</span>
        </div>

        <div className="booking-summary">

          <div>
            <span>Total Bookings</span>
            <h2>{bookings.length}</h2>
          </div>

          <div>
            <span>Confirmed</span>
            <h2>{bookings.filter(b => b.status === 'Confirmed').length}</h2>
          </div>

          <div>
            <span>Pending</span>
            <h2>{bookings.filter(b => b.status === 'Pending').length}</h2>
          </div>

        </div>

        <section className="bookings-list">

          <h2>All Bookings</h2>

          {bookings.map(booking => (

            <div className="booking-card" key={booking.id}>

              <div className="booking-info">
                <h3>{booking.team}</h3>
                <p>{booking.service}</p>
                <span>Event Date: {booking.date}</span>
              </div>

              <div className="booking-price">
                <span>Estimated Price</span>
                <strong>₹{booking.price.toLocaleString('en-IN')}</strong>
              </div>

              <div className={`booking-status ${booking.status.toLowerCase()}`}>
                {booking.status}
              </div>

            </div>

          ))}

        </section>

        <Link to="/explore-teams" className="find-more-teams">
          Find More Event Teams
        </Link>

      </main>
    </div>
  );
}

export default MyBookings;
