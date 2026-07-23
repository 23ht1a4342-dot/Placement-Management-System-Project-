import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./App.css";

import Login from "./components/Pages/Login/Login";
import Register from "./components/Pages/Registration/register";
import AuthRegister from "./components/Pages/Authentication/AuthRegister.jsx";
import Dashboard from "./components/Dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Student from "./components/Student/student";
import EditStudent from "./components/Pages/editstudent/EditStudentPage";
import Sidebar from "./components/Sidebar/sidebar";
import PageNotFound from "./components/Pages/PageNotFound";
import CompanyPage from "./components/Pages/CompanyPage";


function App() {
  const [students, setStudents] = useState([]);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  const deleteStudent = (studentId) => {
    setStudents((prevStudents) =>
      prevStudents.filter(
        (student) => String(student.id) !== String(studentId)
      )
    );
  };

  const updateStudent = (updatedStudent) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) => {
        const studentKey = String(
          student._id || student.id || student.studentId || ""
        );
        const updatedKey = String(
          updatedStudent._id ||
            updatedStudent.id ||
            updatedStudent.studentId ||
            ""
        );

        return studentKey === updatedKey ? updatedStudent : student;
      })
    );
  };

  useEffect(() => {
    setIsPageLoading(true);

    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="app">
      <Sidebar />

      <div className="content">
        {isPageLoading && (
          <div
            style={{
              padding: "12px",
              marginBottom: "12px",
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            Loading...
          </div>
        )}

        {!isPageLoading && (
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Login */}
            <Route
              path="/login"
              element={
                <Login
                  onSwitchToRegister={() => navigate("/auth/register")}
                />
              }
            />

            {/* New Authentication Register */}
            <Route
              path="/auth/register"
              element={<AuthRegister />}
            />

            {/* Existing Register Page */}
            <Route
              path="/register"
              element={
                <Register
                  students={students}
                  onAddStudent={addStudent}
                  onSwitchToLogin={() => navigate("/login")}
                />
              }
            />

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard onAddStudent={addStudent} />
                </ProtectedRoute>
              }
            />

            {/* Students */}
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <Student
                    students={students}
                    onAddStudent={addStudent}
                    onDeleteStudent={deleteStudent}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/students/:studentId"
              element={
                <ProtectedRoute>
                  <Student
                    students={students}
                    onAddStudent={addStudent}
                    onDeleteStudent={deleteStudent}
                />
              </ProtectedRoute>
              }
            />

            {/* Edit Student */}
            <Route
              path="/students/edit/:studentId"
              element={
                <ProtectedRoute>
                  <EditStudent
                    students={students}
                    filteredStudents={students}
                    onUpdateStudent={updateStudent}
                  />
                </ProtectedRoute>
              }
            />

            {/* Companies */}
            <Route path="/companies" element={<CompanyPage />} />
            <Route
              path="/companies/:companyId"
              element={<CompanyPage />}
            />

            {/* 404 Page */}
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        )}
      </div>
    </div>
  );
}

export default App;