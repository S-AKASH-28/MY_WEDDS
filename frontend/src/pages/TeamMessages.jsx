import { useState } from 'react';
import { Link } from 'react-router-dom';
import './TeamMessages.css';

function TeamMessages() {
  const [activeChat, setActiveChat] = useState(1);
  const [message, setMessage] = useState('');

  const [chats, setChats] = useState([
    {
      id: 1,
      client: 'Anjali Menon',
      event: 'Wedding Decoration',
      date: 'Today',
      messages: [
        {
          id: 1,
          sender: 'client',
          text: 'Hello! I am interested in your wedding decoration services.',
          time: '10:30 AM'
        },
        {
          id: 2,
          sender: 'team',
          text: 'Hello Anjali! Thank you for contacting Rose Events. How can we help you?',
          time: '10:35 AM'
        },
        {
          id: 3,
          sender: 'client',
          text: 'Could you share some stage decoration designs?',
          time: '10:40 AM'
        }
      ]
    },
    {
      id: 2,
      client: 'Rahul Nair',
      event: 'Engagement Decoration',
      date: 'Yesterday',
      messages: [
        {
          id: 1,
          sender: 'client',
          text: 'Hi, I would like to know your engagement decoration packages.',
          time: 'Yesterday'
        },
        {
          id: 2,
          sender: 'team',
          text: 'Of course! We have several packages available. Please share your event date.',
          time: 'Yesterday'
        }
      ]
    },
    {
      id: 3,
      client: 'Sneha Thomas',
      event: 'Reception Planning',
      date: 'Monday',
      messages: [
        {
          id: 1,
          sender: 'client',
          text: 'Are you available for a reception in January?',
          time: 'Monday'
        }
      ]
    }
  ]);

  const selectedChat = chats.find(chat => chat.id === activeChat);

  const sendMessage = (event) => {
    event.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: 'team',
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setChats(current =>
      current.map(chat =>
        chat.id === activeChat
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              date: 'Now'
            }
          : chat
      )
    );

    setMessage('');
  };

  return (
    <div className="team-messages-page">

      <nav className="team-messages-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-bookings">Bookings</Link>
          <Link to="/team-gallery">Gallery</Link>
        </div>
      </nav>

      <main className="team-messages-main">

        <div className="team-messages-heading">
          <p>STAY CONNECTED</p>
          <h1>Messages</h1>
          <span>Communicate with clients and discuss their event requirements.</span>
        </div>

        <div className="team-chat-container">

          <aside className="team-chat-sidebar">

            <div className="team-chat-sidebar-heading">
              <h2>Conversations</h2>
              <span>{chats.length} chats</span>
            </div>

            {chats.map(chat => (
              <button
                key={chat.id}
                className={`team-chat-contact ${
                  activeChat === chat.id ? 'active' : ''
                }`}
                onClick={() => setActiveChat(chat.id)}
              >
                <div className="team-chat-avatar">
                  {chat.client.charAt(0)}
                </div>

                <div className="team-chat-contact-info">
                  <h3>{chat.client}</h3>
                  <p>{chat.event}</p>
                  <span>{chat.date}</span>
                </div>
              </button>
            ))}

          </aside>

          <section className="team-chat-window">

            {selectedChat && (
              <>
                <div className="team-chat-header">
                  <div className="team-chat-avatar">
                    {selectedChat.client.charAt(0)}
                  </div>

                  <div>
                    <h3>{selectedChat.client}</h3>
                    <p>{selectedChat.event}</p>
                  </div>
                </div>

                <div className="team-chat-messages">

                  {selectedChat.messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`team-message ${
                        msg.sender === 'team' ? 'sent' : 'received'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span>{msg.time}</span>
                    </div>
                  ))}

                </div>

                <form
                  className="team-chat-input-area"
                  onSubmit={sendMessage}
                >
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={event => setMessage(event.target.value)}
                  />

                  <button type="submit">Send</button>
                </form>
              </>
            )}

          </section>

        </div>

      </main>
    </div>
  );
}

export default TeamMessages;