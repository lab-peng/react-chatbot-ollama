import userImage from "../assets/user.png";
import robotImage from "../assets/robot.png";
import ReactMarkdown from 'react-markdown';
import "./ChatMessage.css";

function ChatMessage({ message, sender }) {
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && <img src={robotImage} width="50" />}
      <div className="chat-message-text markdown-body"><ReactMarkdown>{message}</ReactMarkdown></div>
      {sender === "user" && <img src={userImage} width="50" />}
    </div>
  );
}

export default ChatMessage;
