import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import StudentCard from "../components/StudentCard";
import { StudentContext } from "../context/StudentContext";

function Dashboard() {
  const navigate = useNavigate();

  const { students, addStudent, deleteStudent, updateStudent } =
    useContext(StudentContext);

  const [show, setShow] = useState(true);
  const [filterTop, setFilterTop] = useState(false);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [attendance, setAttendance] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {
    if (name && marks && attendance) {
      const newStudent = {
        name,
        marks: Number(marks),
        attendance: Number(attendance)
      };

      if (editIndex !== null) {
        updateStudent(editIndex, newStudent);
        setEditIndex(null);
      } else {
        addStudent(newStudent);
      }

      setName("");
      setMarks("");
      setAttendance("");
    }
  };

  const editStudent = (index) => {
    const student = students[index];
    setName(student.name);
    setMarks(student.marks);
    setAttendance(student.attendance);
    setEditIndex(index);
  };

  const filteredStudents = students
    .filter((s) => (filterTop ? s.marks > 80 : true))
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f7fb", minHeight: "100vh" }}>
      
      {/* 🔝 Header */}
      <div style={{
        background: "#4a6cf7",
        color: "white",
        padding: "15px",
        textAlign: "center",
        fontSize: "22px",
        fontWeight: "bold"
      }}>
        📚 Student Dashboard
      </div>

      <div style={{ padding: "20px" }}>

        {/* 🎥 Classroom Button */}
        <button
          onClick={() => navigate("/classroom")}
          style={{
            padding: "10px 15px",
            backgroundColor: "#4a6cf7",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "15px"
          }}
        >
          🎥 Join Classroom
        </button>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="🔍 Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginBottom: "20px"
          }}
        />

        {/* ➕ Form */}
        <div style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          marginBottom: "20px"
        }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ margin: "5px", padding: "8px" }}
          />
          <input
            type="number"
            placeholder="Marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            style={{ margin: "5px", padding: "8px" }}
          />
          <input
            type="number"
            placeholder="Attendance"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
            style={{ margin: "5px", padding: "8px" }}
          />

          <button
            onClick={handleSubmit}
            style={{
              padding: "8px 12px",
              backgroundColor: editIndex !== null ? "#f59e0b" : "#10b981",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Controls */}
        <div style={{ marginBottom: "20px" }}>
          <button onClick={() => setShow(!show)} style={{ marginRight: "10px" }}>
            {show ? "Hide" : "Show"}
          </button>

          <button onClick={() => setFilterTop(!filterTop)}>
            {filterTop ? "All Students" : "Top Students"}
          </button>
        </div>

        {/* Cards */}
        {show && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px"
          }}>
            {filteredStudents.map((s, index) => (
              <StudentCard
                key={index}
                name={s.name}
                marks={s.marks}
                attendance={s.attendance}
                onDelete={() => deleteStudent(index)}
                onEdit={() => editStudent(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;