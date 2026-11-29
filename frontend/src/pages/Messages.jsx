import { useState } from 'react';
import { Link } from 'react-router-dom';

function Messages() {

  const [activeChat, setActiveChat] = useState(1);
  const [message, setMessage] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Rose Events',
      category: 'Wedding Decoration',
      image: '/images/team-decoration.jpg',
      messages: [
        { id: 1, sender: 'team', text: 'Hello! Thank you for contacting Rose Events.', time: '10:30 AM' },
        { id: 2, sender: 'client', text: 'Hello! I would like to know about your wedding decoration packages.', time: '10:32 AM' },
        { id: 3, sender: 'team', text: 'Of course! We offer different packages based on your requirements.', time: '10:35 AM' }
      ]
    },
    {
      id: 2,
      name: 'Dream Weddings',
      category: 'Wedding Photography',
      image: '/images/team-photography.jpg',
      messages: [
        { id: 1, sender: 'team', text: 'Welcome to Dream Weddings! How can we help you?', time: 'Yesterday' }
      ]
    },
    {
      id: 3,
      name: 'Golden Moments',
      category: 'Wedding Catering',
      image: '/images/team-catering.jpg',
      messages: [
        { id: 1, sender: 'team', text: 'Thank you for your interest in our catering services.', time: 'Yesterday' }
      ]
    }
  ];

  const [chats, setChats] = useState(conversations);

  const currentChat = chats.find(chat => chat.id === activeChat);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: 'client',
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setChats(current =>
      current.map(chat =>
        chat.id === activeChat
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );

    setMessage('');
  };

  return (
    <div className="messages-page">

      <nav className="messages-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/client-dashboard">Dashboard</Link>
          <Link to="/explore-teams">Explore Teams</Link>
        </div>
      </nav>

      <main className="messages-main">

        <div className="messages-heading">
          <p>STAY CONNECTED</p>
          <h1>Messages</h1>
          <span>Conversations with your event teams, all in one place.</span>
        </div>

        <div className="messages-container">

          <aside className="conversation-list">
            <h3>Conversations</h3>

            {chats.map(chat => (
              <button
                key={chat.id}
                className={`conversation-item ${activeChat === chat.id ? 'selected' : ''}`}
                onClick={() => setActiveChat(chat.id)}
              >
                <img src={chat.image} alt={chat.name} />

                <div>
                  <strong>{chat.name}</strong>
                  <span>{chat.messages[chat.messages.length - 1]?.text}</span>
                </div>
              </button>
            ))}
          </aside>

          <section className="chat-window">

            <div className="chat-header">
              <img src={currentChat.image} alt={currentChat.name} />
              <div>
                <h3>{currentChat.name}</h3>
                <span>{currentChat.category}</span>
              </div>
            </div>

            <div className="chat-messages">
              {currentChat.messages.map(msg => (
                <div
                  key={msg.id}
                  className={`message-bubble ${msg.sender}`}
                >
                  <p>{msg.text}</p>
                  <span>{msg.time}</span>
                </div>
              ))}
            </div>

            <div className="chat-input-area">
              <input
                type="text"
                placeholder="Write your message..."
                value={message}
                onChange={event => setMessage(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') sendMessage();
                }}
              />

              <button onClick={sendMessage}>
                Send
              </button>
            </div>

          </section>

        </div>

      </main>
    </div>
  );
}

export default Messages;