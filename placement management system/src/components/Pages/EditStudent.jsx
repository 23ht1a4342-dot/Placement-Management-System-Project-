import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../Student/student.css";
import api from "../../api/api";

function EditStudent({ students = [] }) {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [loadedStudents, setLoadedStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "",
    cgpa: "",
  });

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

  const allStudents = Array.isArray(students) && students.length > 0 ? students : loadedStudents;
  const student = allStudents.find((item) => {
    const itemKey = String(item._id || item.id || item.studentId || "");
    const studentIdKey = String(studentId || "");
    return (
      itemKey === studentIdKey ||
      String(item.id || "") === studentIdKey ||
      String(item._id || "") === studentIdKey ||
      String(item.studentId || "") === studentIdKey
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
    } else if (studentId) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        branch: "",
        cgpa: "",
      });
    }
  }, [student, studentId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  async function updateStudent(id, updatedData) {
    try {
      await api.put(`/students/${id}`, updatedData);
      alert("Student updated successfully");
      navigate(`/students/${id}`);
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nameValue = formData.name.trim();
    const emailValue = formData.email.trim().toLowerCase();
    const phoneValue = formData.phone.trim();
    const branchValue = formData.branch.trim().toUpperCase();
    const cgpaValue = Number(formData.cgpa);

    if (!nameValue) {
      return;
    }

    const payload = {
      studentName: nameValue,
      email: emailValue,
      phone: phoneValue,
      branch: branchValue,
      cgpa: cgpaValue,
    };

    try {
      const idToUpdate = student?.studentId || student?._id || student?.id;
      if (!idToUpdate) {
        throw new Error("Student ID not found");
      }

      await updateStudent(idToUpdate, payload);
    } catch (error) {
      console.log(error);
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
        <input type="text" name="name" placeholder="Student Name" value={formData.name} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <input type="text" name="branch" placeholder="Branch" value={formData.branch} onChange={handleChange} />
        <input type="text" name="cgpa" placeholder="CGPA" value={formData.cgpa} onChange={handleChange} />
        <button type="submit" className="student-view-button">
          Save Changes
        </button>
        <button type="button" className="student-delete-button" onClick={() => navigate(`/students/${student?.studentId || student?._id || student?.id}`)}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditStudent;
