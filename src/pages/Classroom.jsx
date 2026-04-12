import VideoPanel from "../components/VideoPanel";
import ChatBox from "../components/ChatBox";
import ParticipantList from "../components/ParticipantList";

function Classroom() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#1e1e2f",
        color: "white"
      }}
    >
      {/* 🔝 Header */}
      <div
        style={{
          padding: "10px 20px",
          background: "#2a2a40",
          fontWeight: "bold",
          fontSize: "18px"
        }}
      >
        🎥 Live Classroom
      </div>

      {/* 📺 Main Content */}
      <div style={{ display: "flex", flex: 1 }}>

        {/* 🎥 Video Section */}
        <div
          style={{
            flex: 3,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px"
          }}
        >
          <VideoPanel />
        </div>

        {/* 📊 Side Panel */}
        <div
          style={{
            width: "320px",
            background: "#2a2a40",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "10px"
          }}
        >
          <ChatBox />
          <ParticipantList />
        </div>
      </div>
    </div>
  );
}

export default Classroom;