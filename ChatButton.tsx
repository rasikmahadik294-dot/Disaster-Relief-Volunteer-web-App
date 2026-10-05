import React, { useState, useEffect } from 'react';
import Chat from './Chat';

interface ChatButtonProps {
  missionId: number;
  currentUserId: number;
  currentUserName: string;
  otherUserId: number;
  otherUserName: string;
  className?: string;
}

const ChatButton: React.FC<ChatButtonProps> = ({
  missionId,
  currentUserId,
  currentUserName,
  otherUserId,
  otherUserName,
  className = ""
}) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Fetch unread message count
    const fetchUnreadCount = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/chat/unread/${currentUserId}`);
        const data = await response.json();
        const missionUnread = data.find((item: any) => item.mission_id === missionId);
        setUnreadCount(missionUnread ? missionUnread.unread_count : 0);
      } catch (error) {
        console.error('Error fetching unread count:', error);
      }
    };

    fetchUnreadCount();
    // Poll for unread count every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);

    return () => clearInterval(interval);
  }, [missionId, currentUserId]);

  return (
    <>
      <button
        onClick={() => setIsChatOpen(true)}
        className={`relative px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors ${className}`}
      >
        💬 Chat
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <Chat
        missionId={missionId}
        currentUserId={currentUserId}
        currentUserName={currentUserName}
        otherUserId={otherUserId}
        otherUserName={otherUserName}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </>
  );
};

export default ChatButton;