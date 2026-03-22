import React from 'react';
import './Sidebar.css';

const contacts = [
  { id: 1, name: 'Alice Freeman', message: 'That sounds like a great idea!', time: '10:42 AM', unread: 2, avatar: '#3b82f6' },
  { id: 2, name: 'Bob Smith', message: 'Can you send me the pitch deck?', time: '09:21 AM', unread: 0, avatar: '#8b5cf6' },
  { id: 3, name: 'Design Team', message: 'Jane: I uploaded the new assets.', time: 'Yesterday', unread: 5, avatar: '#ec4899', isGroup: true },
  { id: 4, name: 'Charlie Davis', message: 'See you at 5!', time: 'Yesterday', unread: 0, avatar: '#10b981' },
];

export default function Sidebar({ activeChat, setActiveChat }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Messages</h2>
        <button className="new-chat-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </button>
      </div>
      
      <div className="search-container">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" placeholder="Search messages..." />
      </div>

      <div className="contact-list">
        {contacts.map((contact) => (
          <div 
            key={contact.id} 
            className={`contact-item ${activeChat?.id === contact.id ? 'active' : ''}`}
            onClick={() => setActiveChat(contact)}
          >
            <div className="avatar" style={{ backgroundColor: contact.avatar }}>
              {contact.name.charAt(0)}
            </div>
            <div className="contact-info">
              <div className="contact-top">
                <span className="contact-name">{contact.name}</span>
                <span className="contact-time">{contact.time}</span>
              </div>
              <div className="contact-bottom">
                <span className="contact-message">{contact.message}</span>
                {contact.unread > 0 && <span className="unread-badge">{contact.unread}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
