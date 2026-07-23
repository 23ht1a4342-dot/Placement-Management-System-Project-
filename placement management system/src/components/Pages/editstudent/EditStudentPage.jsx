import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../../Student/student.css";
import api from "../../../api/api.js";

function EditStudentPage({ students = [], filteredStudents = [], onUpdateStudent = () => {} }) {
  const { studentId: id } = useParams();
  const navigate = useNavigate();
  const [loadedStudents, setLoadedStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "",
    cgpa: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await api.get("/students");
        setLoadedStudents(response.data.students || []);
      } catch (error) {
        console.log(error);
      }
    }

    fetchStudents();
  }, []);

  const activeStudents = Array.isArray(filteredStudents) && filteredStudents.length > 0 ? filteredStudents : students;
  const sourceStudents = activeStudents.length > 0 ? activeStudents : loadedStudents;
  const student = sourceStudents.find((item) => {
    const itemKey = String(item._id || item.id || item.studentId || "");
    const routeKey = String(id || "");
    return (
      itemKey === routeKey ||
      String(item.id || "") === routeKey ||
      String(item._id || "") === routeKey ||
      String(item.studentId || "") === routeKey
    );
  });

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.studentName || student.name || "",
        email: student.email || student.mail || "",
        phone: student.phone || "",
        branch: student.branch || "",
        cgpa: student.cgpa || "",
      });
    }
  }, [student]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nameValue = formData.name;
    const emailValue = formData.email;
    const phoneValue = formData.phone;
    const branchValue = formData.branch;
    const cgpaValue = formData.cgpa;

    if (!nameValue) {
      return;
    }

    try {
      const idToUpdate = student?.studentId || student?._id || student?.id;
      if (!idToUpdate) {
        throw new Error("Student ID not found");
      }

      setIsUpdating(true);
      const response = await api.put(`/students/${idToUpdate}`, {
        studentName: nameValue,
        email: emailValue,
        phone: phoneValue,
        branch: branchValue,
        cgpa: cgpaValue,
      });

      onUpdateStudent(response.data.student);
      setIsUpdating(false);
      alert("Student updated successfully");
      navigate(`/students/${idToUpdate}`);
    } catch (error) {
      console.error("Failed to update student", error);
      setIsUpdating(false);
      alert("Update failed");
    }
  };

  if (!student) {
    return (
      <div className="student-card">
        <h2>Student Not Found</h2>
        <Link to="/students" className="student-view-button">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="student-card">
      <h2>Edit Student</h2>
      <form className="student-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="branch"
          placeholder="Branch"
          value={formData.branch}
          onChange={handleChange}
        />
        <input
          type="text"
          name="cgpa"
          placeholder="CGPA"
          value={formData.cgpa}
          onChange={handleChange}
        />
        <button type="submit" className="student-view-button" disabled={isUpdating}>
          {isUpdating ? "Updating..." : "Save Changes"}
        </button>
        <button
          type="button"
          className="student-delete-button"
          onClick={() => navigate(`/students/${id}`)}
          disabled={isUpdating}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditStudentPage;
