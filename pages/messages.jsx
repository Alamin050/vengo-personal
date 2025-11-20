import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { HiArrowLeft, HiSearch, HiChatAlt2 } from 'react-icons/hi';
import useMessagesStore from '@/store/useMessagesStore';
import ConversationItem from '@/components/messages/ConversationItem';

export default function Messages() {
  const router = useRouter();
  const { conversations, setConversations, unreadCount } = useMessagesStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - Replace with API call later
  useEffect(() => {
    const mockConversations = [
      {
        id: 1,
        user: {
          name: 'Fatima',
          username: '@fatima',
          avatar: null,
        },
        lastMessage: 'See you at 8😊',
        timestamp: '12:45 PM',
        unread: true,
      },
      {
        id: 2,
        user: {
          name: 'Ezekiel',
          username: '@ezekiel',
          avatar: null,
        },
        lastMessage: 'Tested the product, everything working perfectly',
        timestamp: '11:11 AM',
        unread: true,
      },
      {
        id: 3,
        user: {
          name: 'Rumbi',
          username: '@rumbi',
          avatar: null,
        },
        lastMessage: 'Are you going to today\'s party?',
        timestamp: '9:00 AM',
        unread: true,
      },
      {
        id: 4,
        user: {
          name: 'Hanif',
          username: '@hanif',
          avatar: null,
        },
        lastMessage: 'You should read today\'s OP chapter',
        timestamp: '9:00 AM',
        unread: true,
      },
    ];

    setConversations(mockConversations);
  }, [setConversations]);

  // Filter conversations
  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark border-b border-background-card">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <HiArrowLeft className="w-6 h-6" />
          </button>

          {/* Title */}
          <h1 className="text-xl font-semibold text-white">Messages</h1>

          {/* New Message Button */}
          <button
            onClick={() => router.push('/messages/new')}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <HiChatAlt2 className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="pb-20">
        {/* Search Bar */}
        <div className="px-4 py-4">
          <div className="relative">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#2D3748] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div>
          {filteredConversations.map((conversation) => (
            <ConversationItem 
              key={conversation.id} 
              conversation={conversation}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredConversations.length === 0 && (
          <div className="text-center py-12 px-4">
            <p className="text-gray-400">No conversations found</p>
          </div>
        )}
      </div>
    </div>
  );
}