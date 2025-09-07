import { useState } from "react";
import ollama from "ollama";
import "./ChatInput.css";

// Assume ollama is already configured and running locally on port 11434

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage() {
    if (inputText.trim() === "") {
      setErrorMessage("You are not allow to send an empty message!");
      setTimeout(() => {
        setErrorMessage("");
      }, 3000);
      return;
    }
    if (isLoading) {
      return;
    }
    setIsLoading(true);
    setInputText("");
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
      },
      {
        message: "Loading...",
        sender: "robot",
        id: crypto.randomUUID(),
      }
    ];
    setChatMessages(newChatMessages);
    const response = await ollama.chat({
      model: "llama3",
      messages: [{ role: "user", content: inputText }],
      stream: false,
      think: false,
    });

    setChatMessages([
      ...newChatMessages.slice(0, newChatMessages.length - 1),
      {
        message: response.message.content,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);
    setInputText("");
    setIsLoading(false);
    setErrorMessage("");
  }

  return (
    <>
      <p className="error">{errorMessage}</p>
      <div className="chat-input-container">
        <input
          className="chat-input"
          placeholder="send a message to chatbot"
          size="30"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          disabled={isLoading}
        />
        <button className="send-button" onClick={sendMessage}>
          send
        </button>
      </div>
    </>
  );
}

export default ChatInput;
