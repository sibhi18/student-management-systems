import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [students, setStudents] = useState([]);

  const getStudents = async () => {
    try {
      const res = await API.get("/");
      setStudents(res.data.student);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const courseCount = new Set(
    students.map((student) => student.course).filter(Boolean)
  ).size;

  const departmentCount = new Set(
    students.map((student) => student.department).filter(Boolean)
  ).size;

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>

      <div className="cards">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h1>{students.length}</h1>
        </div>

        <div className="stat-card">
          <h3>Total Courses</h3>
          <h1>{courseCount}</h1>
        </div>

        <div className="stat-card">
          <h3>Total Departments</h3>
          <h1>{departmentCount}</h1>
        </div>
      </div>

      <div className="welcome-card">
        <h2>Welcome to Student Management System</h2>
        <p>Manage your students, courses and departments easily.</p>
      </div>
    </div>
  );
}

export default Dashboard;