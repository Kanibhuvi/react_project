import { createContext, useState, useEffect } from "react";
import initialStudents from "../data/students";

export const StudentContext = createContext();

function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Fake API (GET)
  const fetchStudents = async () => {
    setLoading(true);

    setTimeout(() => {
      const saved = localStorage.getItem("students");
      const data = saved ? JSON.parse(saved) : initialStudents;

      setStudents(data);
      setLoading(false);
    }, 800); // simulate API delay
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 💾 Save to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, loading]);

  // ➕ Add (POST)
  const addStudent = async (student) => {
    setLoading(true);

    setTimeout(() => {
      setStudents((prev) => [...prev, student]);
      setLoading(false);
    }, 300);
  };

  // 🗑️ Delete (DELETE)
  const deleteStudent = async (index) => {
    setLoading(true);

    setTimeout(() => {
      setStudents((prev) => prev.filter((_, i) => i !== index));
      setLoading(false);
    }, 300);
  };

  // ✏️ Update (PUT)
  const updateStudent = async (index, updatedStudent) => {
    setLoading(true);

    setTimeout(() => {
      setStudents((prev) => {
        const updated = [...prev];
        updated[index] = updatedStudent;
        return updated;
      });
      setLoading(false);
    }, 300);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        addStudent,
        deleteStudent,
        updateStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;