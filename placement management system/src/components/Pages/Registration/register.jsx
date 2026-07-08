import { useState } from "react";
import "./register.css";

function Register() {
    const [studentName, setStudentName] = useState("");
    const [studentEmail, setStudentEmail] = useState("");
    const [studentPhone, setStudentPhone] = useState("");
    const [studentBranch, setStudentBranch] = useState("");
    const [CGPA, setCGPA] = useState("");
    const [studentPassword, setStudentPassword] = useState("");
    const [studentConfirmPassword, setStudentConfirmPassword] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const missingFields = [];
        if (!studentName.trim()) missingFields.push("Name");
        if (!studentEmail.trim()) missingFields.push("Email");
        if (!studentPhone.trim()) missingFields.push("Phone Number");
        if (!studentBranch.trim()) missingFields.push("Branch");
        if (!CGPA.trim()) missingFields.push("CGPA");
        if (!studentPassword) missingFields.push("Password");
        if (!studentConfirmPassword) missingFields.push("Confirm Password");

        if (missingFields.length > 0) {
            const message = `Please fill in: ${missingFields.join(", ")}`;
            alert(message);
            setStatusMessage(message);
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
            const message = "Please enter a valid email address.";
            alert(message);
            setStatusMessage(message);
            return;
        }

        if (studentPassword !== studentConfirmPassword) {
            const message = "Passwords do not match. Please enter the same password in both fields.";
            alert(message);
            setStatusMessage(message);
            return;
        }
        const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailpattern.test(studentEmail)) {
            const message = "Please enter a valid email address.";
            alert(message);
            setStatusMessage(message);
            return;
        }
        const newStudent = {
            name: studentName,
            email: studentEmail,
            phone: studentPhone,
            branch: studentBranch,
            cgpa: CGPA,
            password: studentPassword,
        };

        const existingStudents = JSON.parse(window.localStorage.getItem("registeredStudents") || "[]");
        existingStudents.push(newStudent);
        window.localStorage.setItem("registeredStudents", JSON.stringify(existingStudents));

        const successMessage = "Registration successful!";
        alert(successMessage);
        setStatusMessage(successMessage);
        setStudentName("");
        setStudentEmail("");
        setStudentPhone("");
        setStudentBranch("");
        setCGPA("");
        setStudentPassword("");
        setStudentConfirmPassword("");
    }

    return (
        <div className="register-page">
            <div className="register-card">
                <h2>Placement Management System</h2>
                <h1>Registration Page</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        name="name"
                        type="text"
                        placeholder="Enter userName"
                        value={studentName}
                        onChange={(event) => setStudentName(event.target.value)}
                    />
                    <p>{studentName}</p>
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={studentEmail}
                        onChange={(event) => setStudentEmail(event.target.value)}
                    />
                    <p>{studentEmail}</p>
                    <input
                        name="phone"
                        type="text"
                        placeholder="Phone Number"
                        value={studentPhone}
                        onChange={(event) => setStudentPhone(event.target.value)}
                    />
                    <p>{studentPhone}</p>
                    <input
                        name="branch"
                        type="text"
                        placeholder="Branch"
                        value={studentBranch}
                        onChange={(event) => setStudentBranch(event.target.value)}
                    />
                    <p>{studentBranch}</p>
                    <input
                        name="cgpa"
                        type="text"
                        placeholder="CGPA"
                        value={CGPA}
                        onChange={(event) => setCGPA(event.target.value)}
                    />
                    <p>{CGPA}</p>
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={studentPassword}
                        onChange={(event) => setStudentPassword(event.target.value)}
                    />
                    <p>{studentPassword}</p>
                    <input
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        value={studentConfirmPassword}
                        onChange={(event) => setStudentConfirmPassword(event.target.value)}
                    />
                    <p>{studentConfirmPassword}</p>
                    <button type="submit">Register</button>
                    {statusMessage && <p className="register-message">{statusMessage}</p>}
                </form>
            </div>
        </div>
    );
}
export default Register;