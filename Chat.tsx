import React, { useState, useEffect, useRef } from 'react';
import socket, { joinMissionChat, leaveMissionChat, sendMessage, markMessagesAsRead } from '../services/socket';

interface Message {
  id: number;
  mission_id: number;
  sender_id: number;
  receiver_id: number;
  message: string;
  message_type: string;
  timestamp: string;
  is_read: boolean;
  sender_name: string;
  receiver_name: string;
}

interface ChatProps {
  missionId: number;
  currentUserId: number;
  currentUserName: string;
  otherUserId: number;
  otherUserName: string;
  isOpen: boolean;
  onClose: () => void;
}

const Chat: React.FC<ChatProps> = ({
  missionId,
  currentUserId,
  currentUserName,
  otherUserId,
  otherUserName,
  isOpen,
  onClose
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      joinMissionChat(missionId);
      fetchMessages();
    } else {
      leaveMissionChat(missionId);
    }

    return () => {
      leaveMissionChat(missionId);
    };
  }, [isOpen, missionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleNewMessage = (messageData: Message) => {
      if (
        (messageData.sender_id === currentUserId && messageData.receiver_id === otherUserId) ||
        (messageData.sender_id === otherUserId && messageData.receiver_id === currentUserId)
      ) {
        setMessages(prev => [...prev, messageData]);

        if (messageData.receiver_id === currentUserId) {
          markMessagesAsRead(missionId, currentUserId);
        }
      }
    };

    socket.on("new_message", handleNewMessage);

    return () => {
      socket.off("new_message", handleNewMessage);
    };
  }, [missionId, currentUserId, otherUserId]);

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://localhost:5000/api/chat/mission/${missionId}`);
      const data = await response.json();

      const filteredMessages = data.filter((message: Message) =>
        message.sender_id === currentUserId || message.receiver_id === currentUserId
      );

      setMessages(filteredMessages);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setMessages([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    sendMessage(missionId, currentUserId, otherUserId, newMessage.trim());
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      
      <div className="w-96 h-96 bg-white rounded-lg shadow-lg border border-gray-300 flex flex-col">
        
        {/* Header */}
        <div className="bg-blue-600 text-white p-3 rounded-t-lg flex justify-between items-center">
          <h3 className="font-semibold">Chat with {otherUserName}</h3>
          <button onClick={onClose} className="text-white text-xl">×</button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {isLoading ? (
            <div className="text-center text-gray-500">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-gray-500">Start chatting...</div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender_id === currentUserId ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.sender_id === currentUserId
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.message}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSendMessage} className="p-3 border-t flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 border px-2 py-1 rounded"
            placeholder="Type message..."
          />
          <button className="bg-blue-600 text-white px-3 rounded">
            Send
          </button>
        </form>

      </div>

    </div>
  );
};

export default Chat;