import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

function App() {
  const [activeChat, setActiveChat] = useState(null);
  
  // Dummy messages grouped by chat ID
  const [messages, setMessages] = useState({
    1: [
      { id: 1, senderId: '1', text: 'Hey there! How is the project going?', time: '10:30 AM' },
      { id: 2, senderId: 'me', text: 'It is going great! Almost done with the frontend.', time: '10:41 AM' },
      { id: 3, senderId: '1', text: 'That sounds like a great idea!', time: '10:42 AM' }
    ],
    2: [
      { id: 1, senderId: '2', text: 'Can you send me the pitch deck?', time: '09:21 AM' }
    ]
  });

  const handleSendMessage = (text) => {
    if (!activeChat) return;

    const newMessage = {
      id: Date.now(),
      senderId: 'me',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => ({
      ...prev,
      [activeChat.id]: [...(prev[activeChat.id] || []), newMessage]
    }));
  };

  return (
    <div className="app-container">
      <Sidebar activeChat={activeChat} setActiveChat={setActiveChat} />
      <ChatWindow 
        chat={activeChat} 
        messages={messages[activeChat?.id] || []} 
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;
