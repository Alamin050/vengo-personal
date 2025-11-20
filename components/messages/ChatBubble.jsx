export default function ChatBubble({ message }) {
  const isMe = message.sender === 'me';

  return (
    <div className={`flex mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
        {/* Message Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl ${
            isMe
              ? ' bg-[#8A2BE2]/60 text-white shadow-2xl rounded-br-md'
              : 'bg-primary-purple/40 text-white shadow-2xl rounded-bl-md'
          }`}
        >
          <p className="text-sm leading-relaxed">{message.text}</p>
        </div>

        {/* Timestamp */}
        <span className="text-gray-500 text-xs mt-1 px-1">
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}


// export default function ChatBubble({ message, isGrouped }) {
//   const isMe = message.sender === 'me';

//   return (
//     <div className={`flex ${isGrouped ? 'mb-1' : 'mb-4'} ${isMe ? 'justify-end' : 'justify-start'}`}>
//       <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
//         {/* Message Bubble - IMPROVED ROUNDED CORNERS */}
//         <div
//           className={`px-4 py-3 ${
//             isMe
//               ? 'bg-linear-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-2xl rounded-br-md'
//               : 'bg-[#2D3748] text-white rounded-2xl rounded-bl-md'
//           } ${isGrouped ? (isMe ? 'rounded-tr-md' : 'rounded-tl-md') : ''}`}
//         >
//           <p className="text-sm leading-relaxed warp-break-word">{message.text}</p>
//         </div>

//         {/* Timestamp - Only show if not grouped */}
//         {!isGrouped && (
//           <span className="text-gray-500 text-xs mt-1 px-1">
//             {message.timestamp}
//           </span>
//         )}
//       </div>
//     </div>
//   );
// }