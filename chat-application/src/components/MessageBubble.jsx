import React from 'react';
import './MessageBubble.css';

export default function MessageBubble({ message }) {
  const isSent = message.senderId === 'me';
  
  return (
    <div className={`message-wrapper ${isSent ? 'sent' : 'received'}`}>
      <div className={`message-bubble ${isSent ? 'sent' : 'received'}`}>
        <p className="message-content">{message.text}</p>
        <span className="timestamp">{message.time}</span>
      </div>
    </div>
  );
}
