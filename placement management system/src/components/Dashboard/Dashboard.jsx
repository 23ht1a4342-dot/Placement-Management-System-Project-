import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
    const [totalStudents, setTotalStudents] = useState(252);
    const [placedStudents, setPlacedStudents] = useState(50);
    const [companies, setCompanies] = useState(33);
    const [pendingStudents, setPendingStudents] = useState(40);
    const [name, setName] = useState("Rahul");

    function increaseTotalStudents() {
        setTotalStudents(totalStudents + 1);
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
    function resetStudent(){
        setTotalStudents(250);
    }
    return (
        <div className="dashboard-layout">
            <main className="card">
                <h1>Welcome Back, {name}</h1>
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