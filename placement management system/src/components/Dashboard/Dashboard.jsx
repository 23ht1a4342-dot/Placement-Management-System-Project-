import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Clock from "../Clock/clock";

function Dashboard({ studentName = "Rahul", onAddStudent = () => {} }) {
    const navigate = useNavigate();
    const [totalStudents, setTotalStudents] = useState(252);
    const [placedStudents, setPlacedStudents] = useState(50);
    const [companies, setCompanies] = useState(33);
    const [pendingStudents, setPendingStudents] = useState(40);
    const [name, setName] = useState(studentName);

    useEffect(() => {
        setName(studentName);
    }, [studentName]);

    useEffect(() => {
       alert("Welcome admin");
    }, []);

    function increaseTotalStudents() {
        const newStudent = {
            id: totalStudents + 1,
            name: `Student ${totalStudents + 1}`,
            branch: "N/A",
            email: `student${totalStudents + 1}@example.com`,
        };

        onAddStudent(newStudent);
        setTotalStudents((prev) => prev + 1);
        navigate("/students");
    }
    function increasePlaced() {
        setPlacedStudents(placedStudents + 1);
    }
    function increaseCompanies() {
        setCompanies(companies + 1);
    }
    function increasePending() {
        setPendingStudents(pendingStudents + 1);
    }
    function changeName() {
        setName("Pujitha");
    };
    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    }
    useEffect(()=>{
        const token = localStorage.getItem("token");
        if(!token){
            navigate("/login");
        }
        }, [navigate]); 
    function resetStudent(){
        setTotalStudents(250);
    }
    return (
        <div className="dashboard-layout">
            <main className="card">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <h1>Welcome Back, {name}</h1>
                    <button onClick={handleLogout} style={{padding: '6px 10px'}}>Logout</button>
                </div>
                <Clock /> 
                <button onClick={changeName}>Change Name</button>
                <div className="card">
                    <h2>{totalStudents}</h2>
                    <button onClick={increaseTotalStudents}>Add Student</button>
                    <p>Total Students</p>
                </div>
                <div className="card">
                    <h2>{placedStudents}</h2>
                    <button onClick={increasePlaced}>Add Placed Student</button>
                    <p>Placed</p>
                </div>
                <div className="card">
                    <h2>{companies}</h2>
                    <button onClick={increaseCompanies}>Add Company</button>
                    <p>Companies</p>
                </div>
                <div className="card">
                    <h2>{pendingStudents}</h2>
                    <button onClick={increasePending}>Add Pending Student</button>
                    <p>Pending</p>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;