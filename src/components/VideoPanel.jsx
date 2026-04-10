function VideoPanel() {
  return (
    <div
      style={{
        flex: 2,
        background: "#1e1e2f",
        borderRadius: "10px",
        margin: "10px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "white",
        overflow: "hidden"
      }}
    >
      {/* 🔝 Header */}
      <div style={{ padding: "10px", fontWeight: "bold" }}>
        📹 Live Classroom
      </div>

      {/* 🎥 Video Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "#4a6cf7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px"
          }}
        >
          🎓
        </div>
      </div>

      {/* 🎛️ Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          padding: "15px",
          background: "#2a2a40"
        }}
      >
        <button style={btnStyle}>🎤</button>
        <button style={btnStyle}>📷</button>
        <button style={{ ...btnStyle, background: "#ef4444" }}>❌</button>
      </div>
    </div>
  );
}

// 🎨 Button style
const btnStyle = {
  padding: "10px",
  borderRadius: "50%",
  border: "none",
  background: "#4a6cf7",
  color: "white",
  cursor: "pointer",
  fontSize: "16px"
};

export default VideoPanel;