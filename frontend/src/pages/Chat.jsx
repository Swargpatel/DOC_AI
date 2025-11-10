import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import io from 'socket.io-client';
import { getUsers, getConversation, sendMessage } from '../services/api';
import './Chat.css';

function Chat({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchUsers();
    
    // Initialize socket connection
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.emit('join-chat', currentUser.id);

    newSocket.on('receive-message', (data) => {
      setMessages((prev) => [...prev, {
        sender: { _id: data.senderId },
        message: data.message,
        createdAt: data.timestamp
      }]);
    });

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data.users);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleUserSelect = async (user) => {
    setSelectedUser(user);
    try {
      const response = await getConversation(user._id);
      setMessages(response.data.messages);
    } catch (err) {
      console.error('Error fetching conversation:', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    try {
      await sendMessage({
        receiverId: selectedUser._id,
        message: newMessage
      });

      // Add message to local state
      const messageData = {
        sender: { _id: currentUser.id, username: currentUser.username },
        receiver: { _id: selectedUser._id },
        message: newMessage,
        createdAt: new Date()
      };
      setMessages([...messages, messageData]);

      // Emit socket event
      if (socket) {
        socket.emit('send-message', {
          senderId: currentUser.id,
          receiverId: selectedUser._id,
          message: newMessage
        });
      }

      setNewMessage('');
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="chat-container">
      <nav className="navbar">
        <h2>DOC AI</h2>
        <div className="navbar-right">
          <span>Welcome, {currentUser.username}</span>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/upload">Upload</Link>
          <button onClick={onLogout} className="btn btn-danger">Logout</button>
        </div>
      </nav>
      <div className="container">
        <div className="chat-content">
          <div className="chat-sidebar">
            <h2>Users</h2>
            <div className="users-list">
              {users.map((user) => (
                <div
                  key={user._id}
                  className={`user-item ${selectedUser?._id === user._id ? 'active' : ''}`}
                  onClick={() => handleUserSelect(user)}
                >
                  <div className="user-avatar">{user.username[0].toUpperCase()}</div>
                  <div className="user-info">
                    <h3>{user.username}</h3>
                    <p>{user.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="chat-main">
            {selectedUser ? (
              <>
                <div className="chat-header">
                  <h2>Chat with {selectedUser.username}</h2>
                </div>
                <div className="messages-container">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`message ${msg.sender._id === currentUser.id ? 'sent' : 'received'}`}
                    >
                      <div className="message-content">
                        <p>{msg.message}</p>
                        <span className="message-time">
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleSendMessage} className="message-input-form">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="message-input"
                  />
                  <button type="submit" className="btn btn-primary">
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="no-chat-selected">
                <h2>Select a user to start chatting</h2>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
