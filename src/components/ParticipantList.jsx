function ParticipantList() {
  const participants = ["Student1", "Student2", "Student3"];

  return (
    <div
      style={{
        width: "250px",
        height: "400px",
        background: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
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
        👥 Participants ({participants.length})
      </div>

      {/* 👤 List */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "10px",
          background: "#f5f7fb"
        }}
      >
        {participants.map((p, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
              background: "white",
              padding: "8px",
              borderRadius: "8px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
            }}
          >
            {/* 👤 Avatar */}
            <div
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                background: "#4a6cf7",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "10px",
                fontWeight: "bold"
              }}
            >
              {p.charAt(0)}
            </div>

            {/* Name */}
            <span>{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ParticipantList;