import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./student.css";

function Student({
  name = "Unknown",
  roll = "N/A",
  section = "N/A",
  age = "N/A",
  cgpa = "N/A",
  students: initialStudents = [],
  onSelectStudent = () => {},
  onAddStudent = () => {},
}) {
  const navigate = useNavigate();
  const { studentId } = useParams();
  const [showForm, setShowForm] = useState(false);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", branch: "", email: "", cgpa: "" });
  const [students,setStudents] = useState(initialStudents);
  const[loading,setLoading] = useState(true);
  useEffect(() => {
  setTimeout(() => {
    setStudents([
      {
        id: 1,
        name: "Rahul",
        email: "rahul@example.com",
        branch: "CSE",
        cgpa: "8.5",
      },
    ]);

    setLoading(false);
  }, 2000);
}, []);
 if (loading) {
    return <h2>Loading...</h2>;
  }
  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = (event) => {
    event.preventDefault();

    if (!newStudent.name.trim()) {
      return;
    }

    onAddStudent({
      id: Date.now(),
      name: newStudent.name.trim(),
      branch: newStudent.branch.trim() || "N/A",
      email: newStudent.email.trim(),
      cgpa: newStudent.cgpa.trim() || "N/A",
    });

    setNewStudent({ id: "", name: "", branch: "", email: "", cgpa: "" });
    setShowForm(false);
  };

  const selectedStudent = students.find((student) => String(student.id) === String(studentId));

  if (studentId && selectedStudent) {
    return (
      <div className="student-card">
        <h2>Student Details</h2>
        <div className="student-info">
          <p>
            <strong>ID:</strong> {selectedStudent.id}
          </p>
          <p>
            <strong>Name:</strong> {selectedStudent.name || "Unknown"}
          </p>
          <p>
            <strong>Email:</strong> {selectedStudent.email || selectedStudent.mail || "N/A"}
          </p>
          <p>
            <strong>Branch:</strong> {selectedStudent.branch || "N/A"}
          </p>
          <p>
            <strong>CGPA:</strong> {selectedStudent.cgpa || "N/A"}
          </p>
        </div>
        <button type="button" className="student-form-button" onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  if (Array.isArray(students) && students.length > 0) {
    return (
      <div className="student-card">
        <h2>Students List</h2>

        <button type="button" className="student-form-button" onClick={() => navigate("/register")}>
          Add Student
        </button>

        {showForm && (
          <form className="student-form" onSubmit={handleAddStudent}>
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="branch"
              placeholder="Branch"
              value={newStudent.branch}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={newStudent.email}
              onChange={handleChange}
            />
            <input
              type="text"
              name="cgpa"
              placeholder="CGPA"
              value={newStudent.cgpa}
              onChange={handleChange}
            />
            <button type="submit">Save Student</button>
          </form>
        )}

        <div className="student-table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Branch</th>
                <th>CGPA</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr
                  key={student.id ?? student.email ?? student.mail ?? index}
                  onClick={() => onSelectStudent(student)}
                >
                  <td>
                    <div className="student-table-cell">
                      <strong>{student.name || "Unknown"}</strong>
                    </div>
                  </td>
                  <td>
                    <div className="student-table-cell">
                      {student.email || student.mail || "N/A"}
                    </div>
                  </td>
                  <td>
                    <div className="student-table-cell">{student.branch || "N/A"}</div>
                  </td>
                  <td>
                    <div className="student-table-cell">{student.cgpa || "N/A"}</div>
                  </td>
                  <td>
                    <div className="student-table-cell">
                      <Link
                        to={`/students/${student.id}`}
                        className="student-view-button"
                        onClick={(event) => event.stopPropagation()}
                      >
                        View
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="student-card">
      <h2>Student Details</h2>
      <div className="student-info">
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>Roll No:</strong> {roll}
        </p>
        <p>
          <strong>Section:</strong> {section}
        </p>
        <p>
          <strong>Age:</strong> {age}
        </p>
        <p>
          <strong>CGPA:</strong> {cgpa}
        </p>
      </div>
    </div>
  );
}

export default Student;
