function Student(props) {
  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {props.name}</p>
      <p>Roll No: {props.roll}</p>
      <p>Section: {props.section}</p>
      <p>Age: {props.age}</p>
      <p>CGPA: {props.cgp}</p>
    </div>
  );
}

export default Student;