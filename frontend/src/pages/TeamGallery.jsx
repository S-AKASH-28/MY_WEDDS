import { useState } from 'react';
import { Link } from 'react-router-dom';
import './TeamGallery.css';

function TeamGallery() {
  const [media, setMedia] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Wedding');
  const [description, setDescription] = useState('');

  const handleUpload = (event) => {
    event.preventDefault();

    const fileInput = document.getElementById('gallery-file');
    const file = fileInput.files[0];

    if (!file) {
      alert('Please select a photo or video.');
      return;
    }

    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      alert('Please select a valid image or video.');
      return;
    }

    const mediaUrl = URL.createObjectURL(file);

    const newMedia = {
      id: Date.now(),
      title,
      category,
      description,
      type: file.type.startsWith('image/') ? 'image' : 'video',
      url: mediaUrl,
      fileName: file.name
    };

    setMedia(current => [...current, newMedia]);

    setTitle('');
    setCategory('Wedding');
    setDescription('');
    fileInput.value = '';
  };

  const deleteMedia = (id) => {
    setMedia(current => {
      const item = current.find(mediaItem => mediaItem.id === id);

      if (item) URL.revokeObjectURL(item.url);

      return current.filter(mediaItem => mediaItem.id !== id);
    });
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
                id="gallery-file"
                type="file"
                accept="image/*,video/*"
                required
              />
              <span className="gallery-file-hint">
                Supported formats depend on your browser. Choose an image or video file.
              </span>
            </div>

          </div>

          <button type="submit" className="gallery-upload-button">
            + Upload to Gallery
          </button>

        </form>

        <section className="gallery-collection">

          <div className="gallery-collection-heading">
            <div>
              <h2>Your Gallery</h2>
              <p>{media.length} media item(s)</p>
            </div>
          </div>

          {media.length > 0 ? (
            <div className="gallery-grid">

              {media.map(item => (
                <div className="gallery-card" key={item.id}>

                  <div className="gallery-media">
                    {item.type === 'image' ? (
                      <img src={item.url} alt={item.title} />
                    ) : (
                      <video src={item.url} controls />
                    )}
                  </div>

                  <div className="gallery-card-content">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <button onClick={() => deleteMedia(item.id)}>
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