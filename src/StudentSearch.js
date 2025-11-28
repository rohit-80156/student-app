import React, { useState } from "react";

const StudentSearch = () => {
  const [query, setQuery] = useState("");

  const students = [
    { name: "Rohit Kumar", roll: "101" },
    { name: "Priya Sharma", roll: "102" },
    { name: "Aman Verma", roll: "103" },
    { name: "Sonal Gupta", roll: "104" },
    { name: "Rahul Singh", roll: "105" },
  ];

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()) ||
    student.roll.includes(query)
  );

  return (
    <div style={{ width: "400px", margin: "auto", marginTop: "40px" }}>
      <h2>Student Search</h2>

      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student, index) => (
            <li
              key={index}
              style={{
                padding: "10px",
                border: "1px solid #ddd",
                marginBottom: "10px",
                borderRadius: "5px",
              }}
            >
              <strong>{student.name}</strong> — Roll: {student.roll}
            </li>
          ))
        ) : (
          <p>No student found</p>
        )}
      </ul>
    </div>
  );
};

export default StudentSearch;
    