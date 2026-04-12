import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        background: "#4a6cf7",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      {/* 🎓 Title */}
      <h2 style={{ margin: 0 }}>
        🎓 Student Dashboard
      </h2>

      {/* 🔗 Navigation Buttons */}
      <div>
        <button
          onClick={() => navigate("/")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            background: "white",
            color: "#4a6cf7",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Dashboard
        </button>

        <button
          onClick={() => navigate("/classroom")}
          style={{
            padding: "8px 12px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Classroom
        </button>
      </div>
    </div>
  );
}

export default Navbar;