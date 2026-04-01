import Navbar from "../components/Navbar";
import ChatBot from "../components/ChatBot";

function Chat() {
  return (
    <>
      <Navbar />
      <div className="chat-page">
        <div className="chat-wrapper">
          <h1 className="chat-page-title">💬 Chat with BookVerse AI</h1>
          <p className="chat-page-subtitle">
            Ask me anything about books! I can recommend books, explain stories, 
            answer questions about characters, and help you find your next great read.
          </p>
          <ChatBot />
        </div>
      </div>
    </>
  );
}

export default Chat;

