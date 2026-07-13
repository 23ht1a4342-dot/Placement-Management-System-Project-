import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import "./App.css";
import Login from "./components/Pages/Login/Login";
import Register from "./components/Pages/Registration/register";
import Dashboard from "./components/Dashboard/Dashboard";
import Student from "./components/Student/student";
import Sidebar from "./components/Sidebar/sidebar";
import PageNotFound from "./components/Pages/PageNotFound";
import CompanyPage from "./components/Pages/CompanyPage";

function App() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  return (
    <div className="app">
      <Sidebar />

      <div className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login onSwitchToRegister={() => navigate("/register")} />} />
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
          <Route path="/dashboard" element={<Dashboard onAddStudent={addStudent} />} />
          <Route path="/students" element={<Student students={students} onAddStudent={addStudent} />} />
          <Route path="/students/:studentId" element={<Student students={students} onAddStudent={addStudent} />} />
          <Route path="/companies" element={<CompanyPage />} />
          <Route path="/companies/:companyId" element={<CompanyPage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
