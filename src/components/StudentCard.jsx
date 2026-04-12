function StudentCard(props) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "15px",
        margin: "10px",
        width: "220px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "transform 0.2s",
      }}
    >
      {/* 👤 Name */}
      <h3 style={{ marginBottom: "10px", color: "#333" }}>
        {props.name}
      </h3>

      {/* 📊 Info */}
      <p
        style={{
          background: "#e0f2fe",
          padding: "5px",
          borderRadius: "5px",
          marginBottom: "5px"
        }}
      >
        📊 Marks: <b>{props.marks}</b>
      </p>

      <p
        style={{
          background: "#ecfdf5",
          padding: "5px",
          borderRadius: "5px",
          marginBottom: "10px"
        }}
      >
        📅 Attendance: <b>{props.attendance}%</b>
      </p>

      {/* 🔘 Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={props.onEdit}
          style={{
            flex: 1,
            marginRight: "5px",
            background: "#f59e0b",
            color: "white",
            border: "none",
            padding: "6px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          ✏️ Edit
        </button>

        <button
          onClick={props.onDelete}
          style={{
            flex: 1,
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "6px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;