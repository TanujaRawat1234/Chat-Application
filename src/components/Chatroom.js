import React, { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
} from 'firebase/firestore';
import db from '../firebaseconfig/firebase';
import FirebaseChatService from '../firebaseconfig/firebasechatservice';

function ChatRoom() {
  const [message, setMessage] = useState('');
   const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [users, setUsers] = useState([
    { id: 'user1', name: 'User 1' },
    { id: 'user2', name: 'User 2' },
    { id: 'user3', name: 'User 3' },
    { id: 'user4', name: 'User 4' },
    { id: 'user5', name: 'User 5' },
    { id: 'user6', name: 'User 6' },
    { id: 'user7', name: 'User 7' },
    { id: 'user8', name: 'User 8' },
    { id: 'user9', name: 'User 9' },
    { id: 'user10', name: 'User 10' },
    { id: 'user11', name: 'User 11' },
    { id: 'user12', name: 'User 12' },
    { id: 'user13', name: 'User 13' },
    { id: 'user14', name: 'User 14' },
    { id: 'user15', name: 'User 15' },
  ]);
  const senderId = localStorage.getItem('id'); // Declare senderId here as a global constant

  // Create a state variable for the search query
  const [searchQuery, setSearchQuery] = useState('');

  // Create a state variable for the search query within the selected chat room
  const [chatRoomSearchQuery, setChatRoomSearchQuery] = useState('');

  // Function to fetch messages for a chat room
  const fetchMessages = async (chatRoomId) => {
    try {
      const result = await FirebaseChatService.getMessage(chatRoomId);

      if (result.success) {
        setMessages(result.data);
      } else {
        console.error('Error fetching messages:', result.error);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  useEffect(() => {
    // Initialize the selected user to null by default
    setSelectedUserId(null);
  }, [users]);

  useEffect(() => {
    // Fetch and display messages for the chat room when selectedUserId changes
    if (selectedUserId) {
      const chatRoomId = `${selectedUserId}_${senderId}`;
      fetchMessages(chatRoomId);
    }
  }, [selectedUserId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (message.trim() === '') return;

    // Add a new message to Firestore
    if (selectedUserId) {
      const chatRoomId = `${selectedUserId}_${senderId}`;
      const messagesRef = collection(db, 'Chats', chatRoomId, 'messages');
      await addDoc(messagesRef, {
        text: message,
        senderId: senderId,
        receiverId: selectedUserId,
        createdAt: new Date(),
        user: selectedUserId,
      });

      fetchMessages(chatRoomId);
    }
    setFile(null);
    setMessage('');
  };

  const createOrFetchChatRoom = async (selectedUserId) => {
    try {
      const chatRoomId = `${selectedUserId}_${senderId}`;

      const chatRoomExists = await FirebaseChatService.checkRoomExist(chatRoomId);

      if (!chatRoomExists.success || !chatRoomExists.exists) {
        const chatData = {
          participants: [selectedUserId],
        };

        const result = await FirebaseChatService.create(chatData, chatRoomId);

        if (!result.success) {
          console.error('Error creating chat room:', result.error);
        }
      }

      setSelectedUserId(selectedUserId);

      console.log('Selected user:', selectedUserId);
    } catch (error) {
      console.error('Error creating or fetching chat room:', error);
    }
  };

  const userHasMessages = messages.some(msg => msg.user === selectedUserId);

  return (
    <div className="chat-room">
      <div className="centered-sidebar">
        <h2>Users</h2>
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
         <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
        <ul>
          {users
            .filter((user) =>
              user.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((user) => (
              <li
                key={user.id}
                onClick={() => createOrFetchChatRoom(user.id)}
                className={user.id === selectedUserId ? 'active' : ''}
              >
                {user.name}
              </li>
            ))}
        </ul>
        <div className="chat-header">
          {selectedUserId && (
            <div className="chat-info-box">
              <p>You are chatting with {users.find(user => user.id === selectedUserId)?.name}</p>
            </div>
          )}
        </div>
        {selectedUserId && userHasMessages && ( // Show message search box if a user has been selected and has messages
          <input
            type="text"
            placeholder="Search messages..."
            value={chatRoomSearchQuery}
            onChange={(e) => setChatRoomSearchQuery(e.target.value)}
            style={{ marginBottom: '10px' }}
          />
        )}
      </div>
      <div className="centered-chat-content">
        <div className="messages-box">
          <div className="messages">
            {messages
              .filter((msg) =>
                msg.text.toLowerCase().includes(chatRoomSearchQuery.toLowerCase())
              )
              .map((msg) => (
                <div key={msg.id} 
                style={{ marginBottom: '10px' }}
                >
                  <strong>{msg.user}:</strong> {msg.text}
                </div>
              ))}
          </div>
          {selectedUserId && ( 
            <form onSubmit={sendMessage}>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                style={{ marginBottom: '10px' }}
              />
              <button type="submit">Send</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatRoom;
