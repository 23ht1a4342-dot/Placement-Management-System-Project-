import { useState, useEffect } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import "./student.css";
import api from "../../api/api.js";

function Student({
  name = "Unknown",
  roll = "N/A",
  section = "N/A",
  age = "N/A",
  cgpa = "N/A",
  students: initialStudents = [],
  onSelectStudent = () => {},
  onAddStudent = () => {},
  onDeleteStudent = () => {},
}) {
  const navigate = useNavigate();
  const { studentId } = useParams();
  const [showForm, setShowForm] = useState(false);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", branch: "", email: "", phone: "", cgpa: "" });
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;
  const [sortField, setSortField] = useState("studentName");
  const [order, setOrder] = useState("asc");
  const token = localStorage.getItem("token");

  async function fetchStudents(pageNumber = 1) {
  try {
    setLoading(true);
    const response = await api.get(
      `/students?page=${pageNumber}&limit=${limit}&sort=${sortField}&order=${order}`,
      {
        headers:{
          Authorization: `Bearer ${token}`
        }
      }
    );
    setStudents(response.data.students);
    setPage(response.data.page ?? pageNumber);
    setTotalPages(response.data.totalPages);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
}
async function searchStudents(value){
  try {
    setLoading(true);
    const response = await api.get(`/students/search?query=${value}`);
    setStudents(response.data.students);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
}
useEffect(() => {
  fetchStudents(page);
}, [page]);

  useEffect(() => {
    if (Array.isArray(initialStudents) && initialStudents.length > 0) {
      setStudents(initialStudents);
    }
  }, [initialStudents]);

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
      id: students.length + 1,
      name: newStudent.name.trim(),
      branch: newStudent.branch.trim() || "N/A",
      email: newStudent.email.trim(),
      phone: newStudent.phone.trim(),
      cgpa: newStudent.cgpa.trim() || "N/A",
    });

    setNewStudent({ id: "", name: "", branch: "", email: "", phone: "", cgpa: "" });
    setShowForm(false);
  };

  const selectedStudent = students.find((student) => {
    const studentKey = String(student._id || student.id || student.studentId || "");
    const routeKey = String(studentId || "");
    return (
      studentKey === routeKey ||
      String(student.studentId || "") === routeKey ||
      String(student._id || "") === routeKey ||
      String(student.id || "") === routeKey
    );
  });

  async function handleSearchSubmit(event){
  event.preventDefault();

  if (!searchTerm.trim()) {
    setPage(1);
    await fetchStudents(1);
    return;
  }
  await searchStudents(searchTerm);
}
  async function deleteStudent(id) {
    try {
      const response = await api.delete(`/students/${id}`);
      if (response?.data?.success) {
        alert("Student deleted successfully");
        await fetchStudents();
        navigate("/students");
      }
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  }

  async function updateStudent(id, updatedData) {
    try {
      await api.put(`/students/${id}`, updatedData);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  }

  const handleDeleteStudent = async (event, selectedStudent_id) => {
    event.preventDefault();
    event.stopPropagation();
    await deleteStudent(selectedStudent_id);
  };

  const handleUpdateStudent = async (event, selectedStudent_id, updatedData) => {
    event.preventDefault();
    event.stopPropagation();
    await updateStudent(selectedStudent_id, updatedData);
  };

  if (loading) {
    return (
      <div className="student-card">
        <h2>Loading...</h2>
        <p>Please wait while the student data is loading.</p>
      </div>
    );
  }

  if (studentId && selectedStudent) {
    return (
      <div className="student-card">
        <h2>Student Details</h2>
        <div className="student-info">
          <p>
            <strong>ID:</strong> {selectedStudent.id || selectedStudent.studentId || selectedStudent._id}
          </p>
          <p>
            <strong>Name:</strong> {selectedStudent.studentName || selectedStudent.name || "Unknown"}
          </p>
          <p>
            <strong>Email:</strong> {selectedStudent.email || selectedStudent.mail || "N/A"}
          </p>
          <p>
            <strong>Phone:</strong> {selectedStudent.phone || "N/A"}
          </p>
          <p>
            <strong>Branch:</strong> {selectedStudent.branch || "N/A"}
          </p>
          <p>
            <strong>CGPA:</strong> {selectedStudent.cgpa || "N/A"}
          </p>
        </div>
        <div className="student-action-group">
          <button type="button" className="student-form-button" onClick={() => navigate("/students")}>
            Back to Students
          </button>
          <button
            type="button"
            className="student-delete-button"
            onClick={(event) => handleDeleteStudent(event, selectedStudent.studentId || selectedStudent._id || selectedStudent.id)}
          >
            Delete
          </button>
        </div>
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

        <form onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Searching student..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </form>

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
              name="phone"
              placeholder="Phone"
              value={newStudent.phone}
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
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Branch</th>
                <th>CGPA</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => {
                const studentKey = student.studentId || student._id || student.id || "";

                return (
                <tr
                  key={student.id ?? student.email ?? student.mail ?? index}
                  onClick={() => onSelectStudent(student)}
                >
                   <td>
                   <img
                     src={`http://localhost:5000/uploads/${student.image}`}
                     alt={student.studentName}
                     className="student-image"
                   />
                   </td>
                  <td>
                    <div className="student-table-cell">
                      <strong>{student.studentName || student.name || "Unknown"}</strong>
                    </div>
                  </td>
                  <td>
                    <div className="student-table-cell">
                      {student.email || student.mail || "N/A"}
                    </div>
                  </td>
                  <td>
                    <div className="student-table-cell">{student.phone || "N/A"}</div>
                  </td>
                  <td>
                    <div className="student-table-cell">{student.branch || "N/A"}</div>
                  </td>
                  <td>
                    <div className="student-table-cell">{student.cgpa || "N/A"}</div>
                  </td>
                  <td>
                    <div className="student-table-cell student-action-group">
                      <Link
                        to={`/students/${studentKey}`}
                        className="student-view-button"
                        onClick={(event) => event.stopPropagation()}
                     >
                      View
                    </Link>

                    <Link
                      to={`/students/edit/${studentKey}`}
                      className="student-view-button"
                      onClick={(event) => event.stopPropagation()}
                   >
                    Edit
                  </Link>
                      <button
                        type="button"
                        className="student-delete-button"
                        onClick={(event) => handleDeleteStudent(event, studentKey)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
          <div className="pagination">
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>

            <span>
              {" "}Page {page} of {totalPages} {""}
            </span>

            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
            >
              Next
            </button>
            <select value={sortField}
            onChange={(e)=>{
                setSortField(e.target.value);
                fetchStudents(1);
            }}            
            > 
              <option value="studentName">Student Name</option>
              <option value="cgpa">CGPA</option>
              <option value="branch">Branch</option>
            </select>
            order dropdown 
            <select
            value={order}
            onChange={(e)=>{
                setOrder(e.target.value);
                fetchStudents(1);
            }}>
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
            </select>
          </div>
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
