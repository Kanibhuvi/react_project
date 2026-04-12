import { useState } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    setChat([...chat, message]);
    setMessage("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "400px",
        width: "300px",
        background: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        overflow: "hidden"
      }}
    >
      {/* 🔝 Header */}
      <div
        style={{
          background: "#4a6cf7",
          color: "white",
          padding: "10px",
          fontWeight: "bold"
        }}
      >
        💬 Chat
      </div>

      {/* 💬 Messages */}
      <div
        style={{
          flex: 1,
          padding: "10px",
          overflowY: "auto",
          background: "#f5f7fb"
        }}
      >
        {chat.length === 0 ? (
          <p style={{ color: "gray" }}>No messages yet...</p>
        ) : (
          chat.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: "8px"
              }}
            >
              <div
                style={{
                  background: "#4a6cf7",
                  color: "white",
                  padding: "8px 12px",
                  borderRadius: "15px",
                  maxWidth: "70%"
                }}
              >
                {msg}
              </div>
            </div>
          ))
        )}
      </div>

      {/* ✏️ Input */}
      <div
        style={{
          display: "flex",
          padding: "10px",
          borderTop: "1px solid #eee"
        }}
      >
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginRight: "5px"
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            background: "#4a6cf7",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBox;