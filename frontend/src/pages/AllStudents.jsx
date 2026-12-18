import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AllStudents() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const getStudents = async () => {
    try {
      const res = await API.get("/");
        console.log("API RESPONSE:", res.data);
      setStudents(res.data.student);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Edit student
  const handleEdit = (student) => {
    navigate("/add-student", {
      state: { student },
    });
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/${id}`);
      alert("Student deleted successfully");
      getStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2 className="page-title">All Students</h2>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.status}</td>
                
              

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {students.length === 0 && (
          <p className="empty-message">No students found.</p>
        )}
      </div>
    </div>
  );
}

export default AllStudents;