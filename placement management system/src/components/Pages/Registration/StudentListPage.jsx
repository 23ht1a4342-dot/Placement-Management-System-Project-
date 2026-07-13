import StudentTable from "./StudentTable";
import "./register.css";

function StudentListPage({students}) {
    return (
        <div className="register-page">
            <div className="register-card">
                <h2>Placement Management System</h2>
                <h1>Students List</h1>
                <StudentTable students={students} />
            </div>
        </div>
    );
}
export default StudentListPage; 


