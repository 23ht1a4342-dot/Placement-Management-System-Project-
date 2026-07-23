function Student({
  studentName,
  studentId,
  branch,
  email,
  phone,
  cgpa,
}) {
  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {studentName}</p>
      <p>Student ID: {studentId}</p>
      <p>Branch: {branch}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>CGPA: {cgpa}</p>
    </div>
  );
}

export default Student;