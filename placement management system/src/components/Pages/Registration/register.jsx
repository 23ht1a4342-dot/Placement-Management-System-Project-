import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Student from "../../Student/student";
import "./register.css";
import api from "../../../api/api.js";

function Register({ students, onAddStudent, onSwitchToLogin }) {
    const navigate = useNavigate();

    const [studentName, setStudentName] = useState("");
    const [studentEmail, setStudentEmail] = useState("");
    const [studentPhone, setStudentPhone] = useState("");
    const [studentBranch, setStudentBranch] = useState("");
    const [CGPA, setCGPA] = useState("");
    const [studentPassword, setStudentPassword] = useState("");
    const [studentConfirmPassword, setStudentConfirmPassword] = useState("");
    const [studentImage, setStudentImage] = useState(null);

    const [statusMessage, setStatusMessage] = useState("");
    const [isRegistering, setIsRegistering] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);

    async function registerStudent(event) {
        event.preventDefault();
        if (isRegistering) {
            return;
        }
        if (
            !studentName ||
            !studentEmail ||
            !studentPhone ||
            !studentBranch ||
            !CGPA
        ) {
            setStatusMessage("Please fill all fields.");
            return;
        }

        if (studentPassword !== studentConfirmPassword) {
            setStatusMessage("Passwords do not match.");
            return;
        }

        setIsRegistering(true);
        setStatusMessage("Registering...");

        const formData = new FormData();

        formData.append("studentName", studentName.trim());
        formData.append("email", studentEmail.trim().toLowerCase());
        formData.append("phone", studentPhone.trim());
        formData.append("branch", studentBranch.trim().toUpperCase());
        formData.append("cgpa", CGPA);

        if (studentImage) {
            formData.append("image", studentImage);
        }
        for (const pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }
        try {
            const response = await api.post("/students",formData);
            if (onAddStudent) {
                onAddStudent(response.data.student);
            }
            setStatusMessage("Student registered successfully.");

            setStudentName("");
            setStudentEmail("");
            setStudentPhone("");
            setStudentBranch("");
            setCGPA("");
            setStudentPassword("");
            setStudentConfirmPassword("");
            setStudentImage(null);

            navigate("/students");
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Registration failed.";

            setStatusMessage(message);
        } finally {
            setIsRegistering(false);
        }
    }

    return (
        <div className="register-page">
            <div className="register-card">

                <h2>Placement Management System</h2>
                <h1>Registration Page</h1>

                <form onSubmit={registerStudent}>

                    <input
                        type="text"
                        placeholder="Student Name"
                        value={studentName}
                        onChange={(event) =>
                            setStudentName(event.target.value)
                        }
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={studentEmail}
                        onChange={(event) =>
                            setStudentEmail(event.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={studentPhone}
                        onChange={(event) =>
                            setStudentPhone(event.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Branch"
                        value={studentBranch}
                        onChange={(event) =>
                            setStudentBranch(event.target.value)
                        }
                    />

                    <input
                        type="number"
                        placeholder="CGPA"
                        value={CGPA}
                        onChange={(event) =>
                            setCGPA(event.target.value)
                        }
                    />

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            setStudentImage(event.target.files[0])
                        }
                    />

                    <div className="password-field">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={studentPassword}
                            onChange={(event) =>
                                setStudentPassword(event.target.value)
                            }
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    <div className="password-field">
                        <input
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            placeholder="Confirm Password"
                            value={studentConfirmPassword}
                            onChange={(event) =>
                                setStudentConfirmPassword(
                                    event.target.value
                                )
                            }
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                        >
                            {showConfirmPassword
                                ? "Hide"
                                : "Show"}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={isRegistering}
                    >
                        {isRegistering
                            ? "Registering..."
                            : "Register Student"}
                    </button>

                    <p className="auth-switch">
                        <span
                            style={{
                                color: "#2563eb",
                                cursor: "pointer",
                                textDecoration: "underline",
                            }}
                            onClick={onSwitchToLogin}
                        >
                            Already have an account?
                        </span>
                    </p>

                    {statusMessage && (
                        <p className="register-message">
                            {statusMessage}
                        </p>
                    )}

                </form>

                {students.length > 0 && (
                    <Student
                        students={students}
                        onSelectStudent={setSelectedStudent}
                    />
                )}

                {selectedStudent && (
                    <Student
                        name={selectedStudent.studentName}
                        roll={selectedStudent.studentId}
                        cgpa={selectedStudent.cgpa}
                    />
                )}

            </div>
        </div>
    );
}

export default Register;