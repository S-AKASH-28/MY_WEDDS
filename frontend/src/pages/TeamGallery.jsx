
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './TeamGallery.css';

const BACKEND_URL = 'http://localhost:5000';

function TeamGallery() {
  const [media, setMedia] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Wedding');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fileInput = useRef(null);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await apiRequest('/users/gallery');
      setMedia(data.gallery || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    const file = fileInput.current?.files[0];

    if (!file) {
      setError('Please select a photo or video.');
      return;
    }

    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setError('Please select a valid image or video.');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError('File size must be less than 50 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('media', file);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('description', description);

    setUploading(true);
    setError('');
    setMessage('');

    try {
      const data = await apiRequest('/users/gallery', {
        method: 'POST',
        body: formData
      });

      setMedia(data.gallery);
      setTitle('');
      setCategory('Wedding');
      setDescription('');

      if (fileInput.current) {
        fileInput.current.value = '';
      }

      setMessage('Media uploaded successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const deleteMedia = async (id) => {
    if (!window.confirm('Are you sure you want to delete this media?')) {
      return;
    }

    setError('');
    setMessage('');

    try {
      const data = await apiRequest(`/users/gallery/${id}`, {
        method: 'DELETE'
      });

      setMedia(data.gallery);
      setMessage('Media deleted successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="team-gallery-page">

      <nav className="team-gallery-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-services">Services</Link>
        </div>
      </nav>

      <main className="team-gallery-main">

        <div className="team-gallery-heading">
          <div>
            <p>SHOWCASE YOUR WORK</p>
            <h1>Photo & Video Gallery</h1>
            <span>Share your previous events and creative work with clients.</span>
          </div>
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        <form className="gallery-upload-form" onSubmit={handleUpload}>

          <h2>Upload New Media</h2>
          <p>Add photos or videos from events handled by your team.</p>

          <div className="gallery-form-grid">

            <div className="gallery-field">
              <label>Media Title</label>
              <input
                value={title}
                onChange={event => setTitle(event.target.value)}
                placeholder="e.g. Elegant Wedding Decoration"
                required
              />
            </div>

            <div className="gallery-field">
              <label>Event Category</label>
              <select
                value={category}
                onChange={event => setCategory(event.target.value)}
              >
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Birthday</option>
                <option>Reception</option>
                <option>Corporate Event</option>
                <option>Other</option>
              </select>
            </div>

            <div className="gallery-field gallery-full-width">
              <label>Description</label>
              <textarea
                value={description}
                onChange={event => setDescription(event.target.value)}
                placeholder="Tell clients about this event..."
                rows="3"
              />
            </div>

            <div className="gallery-field gallery-full-width">
              <label>Select Photo or Video</label>
              <input
                ref={fileInput}
                type="file"
                accept="image/*,video/*"
                required
              />
              <span className="gallery-file-hint">
                Select an image or video. Maximum file size: 50 MB.
              </span>
            </div>

          </div>

          <button
            type="submit"
            className="gallery-upload-button"
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : '+ Upload to Gallery'}
          </button>

        </form>

        <section className="gallery-collection">

          <div className="gallery-collection-heading">
            <div>
              <h2>Your Gallery</h2>
              <p>{media.length} media item(s)</p>
            </div>
          </div>

          {loading ? (
            <p>Loading gallery...</p>
          ) : media.length > 0 ? (
            <div className="gallery-grid">

              {media.map(item => (
                <div className="gallery-card" key={item._id}>

                  <div className="gallery-media">
                    {item.type === 'image' ? (
                      <img
                        src={`${BACKEND_URL}${item.url}`}
                        alt={item.title}
                      />
                    ) : (
                      <video
                        src={`${BACKEND_URL}${item.url}`}
                        controls
                      />
                    )}
                  </div>

                  <div className="gallery-card-content">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <button onClick={() => deleteMedia(item._id)}>
                      Delete Media
                    </button>
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="empty-gallery">
              <h2>Your gallery is waiting</h2>
              <p>Upload your first event photo or video to showcase your work.</p>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default TeamGallery;
