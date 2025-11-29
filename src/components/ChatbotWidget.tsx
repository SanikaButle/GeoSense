// ChatbotWidget.tsx
import { useState, useEffect, useRef } from "react";
import { Bot, X, Send } from "lucide-react";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { text: string; from: "user" | "bot"; time: string }[]
  >([]);
  const msgRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (!message.trim()) return;
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessages((prev) => [
      ...prev,
      { text: message, from: "user", time: timestamp },
    ]);
    setMessage("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "This is a bot reply 🤖", from: "bot", time: timestamp },
      ]);
    }, 600);
  };

  const onClick = () => setOpen((prev) => !prev);

  const handleClickOutside = (e: MouseEvent) => {
    const popup = document.getElementById("chatbot-popup");
    const chatButton = document.getElementById("chatbot-btn");

    if (
      open &&
      popup &&
      !popup.contains(e.target as Node) &&
      chatButton &&
      !chatButton.contains(e.target as Node)
    ) {
      setOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    msgRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      {/* Floating Button */}
      <button
        id="chatbot-btn"
        onClick={onClick}
        className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center z-50 transition-all duration-300 cursor-pointer animate-[float_3s_ease-in-out_infinite]"
        title="Open Chatbot"
      >
        <Bot size={55} className="p-2!" />
      </button>

      {/* Chat Window */}
      {open && (
        <div
          id="chatbot-popup"
          className="fixed bottom-22 right-8 w-[400px] max-w-full h-[600px] rounded-xl shadow-[0_8px_32px_rgba(31,38,135,0.37)] backdrop-blur-xl bg-white/30 border border-white/20 flex flex-col z-50 animate-[fadeInUp_0.35s_ease] overflow-hidden"
        >
          {/* Header (Glass) */}
          <div className="flex justify-between items-center p-3! bg-white/20 backdrop-blur-md border-b border-white/30">
            <h4 className="font-semibold text-md text-gray-900">
              Smart Assistant
            </h4>
            <button
              onClick={onClick}
              className="hover:bg-white/30 p-1! rounded-full transition cursor-pointer"
              title="Close"
            >
              <X size={18} className="text-gray-800" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3! overflow-y-auto space-y-3 bg-linear-to-br from-white/40 to-white/10">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.from === "user"
                    ? "ml-auto items-end"
                    : "mr-auto items-start"
                }`}
              >
                <div
                  className={`px-4! py-2! text-sm rounded-2xl shadow-md ${
                    msg.from === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-white/70 text-gray-800 rounded-bl-sm backdrop-blur-md"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-600 mt-1!">
                  {msg.time}
                </span>
              </div>
            ))}
            <div ref={msgRef} />
          </div>

          {/* Input Area */}
          <div className="flex items-center gap-2! p-3! border-t border-white/25 bg-white/30 backdrop-blur-xl">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-3! py-2! bg-white/60 text-gray-900 border border-white/40 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none backdrop-blur-md"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2! rounded-xl shadow-lg transition cursor-pointer"
              title="Send Message"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
