import { useState, useRef, useEffect } from "react";

function ChatBot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm BookVerse AI, your friendly book assistant! 📚 I can help you find the perfect book, explain stories, answer questions about characters, and more. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);

  // Check backend connection on mount
  useEffect(() => {
    checkBackendConnection();
  }, []);

  const checkBackendConnection = async () => {
    try {
      const response = await fetch("http://localhost:5000/health");
      if (response.ok) {
        setIsConnected(true);
      } else {
        setIsConnected(false);
      }
    } catch (error) {
      setIsConnected(false);
      console.error("Backend connection check failed:", error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.reply || `Server error: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = { role: "assistant", content: data.reply || "I'm here to help! What would you like to know about our books?" };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsConnected(true); // Mark as connected on successful request
    } catch (error) {
      console.error("Error:", error);
      setIsConnected(false);
      let errorMessage = "I'm sorry, I'm having trouble connecting to the server. ";
      
      if (error.message.includes("fetch") || error.name === "TypeError") {
        errorMessage += "Please make sure the backend server is running on port 5000.\n\n";
        errorMessage += "To start the backend:\n";
        errorMessage += "1. Open a terminal\n";
        errorMessage += "2. Navigate to the backend folder: cd backend\n";
        errorMessage += "3. Run: npm start\n";
        errorMessage += "4. Make sure Python dependencies are installed: pip install google-generativeai";
      } else {
        errorMessage += error.message;
      }
      
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="chatbot-title">
          <span className="chatbot-icon">🤖</span>
          <h3>BookVerse AI Assistant</h3>
          <span className={`connection-status ${isConnected ? "connected" : "disconnected"}`}>
            {isConnected ? "🟢 Connected" : "🔴 Disconnected"}
          </span>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.role === "user" ? "user-message" : "assistant-message"}`}
          >
            <div className="message-content">
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="chat-message assistant-message">
            <div className="message-content">
              <span className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-input-container">
        <input
          type="text"
          className="chatbot-input"
          placeholder="Ask me about books, get recommendations, or ask questions..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <button
          className="chatbot-send-btn"
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
        >
          <span>📤</span>
        </button>
      </div>
    </div>
  );
}

export default ChatBot;

