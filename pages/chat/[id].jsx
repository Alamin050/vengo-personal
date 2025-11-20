import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { HiArrowLeft } from "react-icons/hi";
import { AiOutlineCamera } from "react-icons/ai";
import { BsPlusLg } from "react-icons/bs";
import { VscSend } from "react-icons/vsc";
import { PiDotsThreeVerticalBold } from "react-icons/pi";
import useMessagesStore from "@/store/useMessagesStore";
import ChatBubble from "@/components/messages/ChatBubble";

export default function Chat() {
  const router = useRouter();
  const { id } = router.query;
  const {
    messages,
    setMessages,
    addMessage,
    activeConversation,
    setActiveConversation,
  } = useMessagesStore();
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Mock conversation data
  useEffect(() => {
    if (id) {
      // Mock conversation user
      const mockConversation = {
        id: id,
        user: {
          name: "Fatima",
          username: "@fatima",
          status: "Online",
        },
      };

      // Mock messages
      const mockMessages = [
        {
          id: 1,
          text: "Hey",
          timestamp: "9:00",
          sender: "other",
        },
        {
          id: 2,
          text: "Hey, how're you?",
          timestamp: "9:10",
          sender: "me",
        },
        {
          id: 3,
          text: "Are we meeting today?",
          timestamp: "9:10",
          sender: "me",
        },
        {
          id: 4,
          text: "Yes we're😊",
          timestamp: "12:30",
          sender: "other",
        },
        {
          id: 5,
          text: "See you at 8😊",
          timestamp: "12:45",
          sender: "me",
        },
      ];

      setActiveConversation(mockConversation);
      setMessages(mockMessages);
    }
  }, [id, setActiveConversation, setMessages]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        text: newMessage,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: false,
        }),
        sender: "me",
      };

      addMessage(message);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-card border-b border-background-card">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Left: Back + User Info */}
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={() => router.back()}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <HiArrowLeft className="w-5 h-5" />
            </button>

            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary-purple to-primary-pink" />
              <div>
                <h3 className="text-white font-semibold text-sm">
                  {activeConversation?.user?.name || "User"}
                </h3>
                <p className="text-accent-green text-xs">
                  {activeConversation?.user?.status || "Online"}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Menu */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <PiDotsThreeVerticalBold className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6 bg-linear-to-b from-[#1A1F3A] to-background-dark">
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 bg-background-dark py-4 px-3">
        <div className="flex items-end gap-2">
          {/* Attachment Button */}
          <button className="py-3 text-gray-400 hover:text-white transition-colors">
            <BsPlusLg className="w-6 h-6" />
          </button>

          {/* Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400 truncate"
            />

            {/* Show icon only when input is empty */}
            {newMessage.trim() === "" && (
              <AiOutlineCamera className="absolute z-40 w-6 h-6 right-3 top-[13px] text-gray-400 hover:text-white transition-colors" />
            )}
          </div>

          {/* Send Button */}

          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className={`p-3 rounded-xl border transition-all duration-200 ${
              newMessage.trim()
                ? "border-primary-purple text-primary-purple hover:shadow-lg"
                : "border-gray-600 text-gray-500 cursor-not-allowed"
            }`}
          >
            <VscSend className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
