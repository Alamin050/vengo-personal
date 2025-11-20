import { useRouter } from 'next/router';

export default function ConversationItem({ conversation }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/chat/${conversation.id}`)}
      className="flex items-center gap-3 px-4 py-4 hover:bg-background-card transition-colors cursor-pointer border-b border-background-card"
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="w-14 h-14 rounded-full bg-linear-to-br from-primary-purple to-primary-pink" />
        {conversation.unread && (
          <div className="absolute top-0 right-0 w-3 h-3 bg-primary-purple rounded-full border-2 border-background-dark" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-white font-semibold text-sm truncate">
            {conversation.user.name}
          </h3>
          <span className="text-gray-400 text-xs shrink-0 ml-2">
            {conversation.timestamp}
          </span>
        </div>
        <p className="text-gray-400 text-sm truncate">
          {conversation.lastMessage}
        </p>
      </div>

      {/* Unread Indicator */}
      {conversation.unread && (
        <div className="shrink-0">
          <div className="w-2 h-2 bg-primary-purple rounded-full" />
        </div>
      )}
    </div>
  );
}