import './App.css'

function App() {
  let name: string = "Ling-o, Christian Lee D.";
  let course: string = "Information Technology";
  let isEnrolled: boolean = true;
  const subjects = ["Ethics","Database Managment","Networking","Programming","PATHFIT"];
  return (
    <>
      <h1>{name}</h1>

      <h2>{course}</h2>

      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  )
}

export default App
