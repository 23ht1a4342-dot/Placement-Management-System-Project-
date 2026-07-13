import "./register.css";

function StudentTable({ students, onSelectStudent = () => {} }) {
    return (
        <div className="register-page">
            <div className="register-card">
                <h2>Placement Management System</h2>
                <h1>Students List</h1>
                <div className="students-table" style={{ marginTop: 16 }}>
                    <h3>Students</h3>
                    {students.length === 0 ? (
                        <p>No students saved yet.</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Branch</th>
                                    <th>CGPA</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student, index) => (
                                    <tr
                                        key={student.email || index}
                                        onClick={() => onSelectStudent(student)}
                                    >
                                        <td>{index + 1}</td>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.phone}</td>
                                        <td>{student.branch}</td>
                                        <td>{student.cgpa}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>   
            </div>
        </div>
    );
}
export default StudentTable;
