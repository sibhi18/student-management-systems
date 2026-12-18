
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

function AddStudent() {
  const location = useLocation();
  const navigate = useNavigate();

  const student = location.state?.student;

  const [formData, setFormData] = useState({
    name: student?.name || "",
    department: student?.department || "",
    mobile: student?.mobile || "",
    status: student?.status || "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (student) {
        await API.put(`/${student._id}`, formData);
        alert("Student updated successfully");
      } else {
        await API.post("/", formData);
        alert("Student added successfully");
      }

      navigate("/all-students");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div>
      <h2 className="page-title">
        {student ? "Update Student" : "Add Student"}
      </h2>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student name"
            required
          />

          <label>Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter department"
            required
          />

          <label>Mobile</label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Enter mobile number"
            required
          />

          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">
            {student ? "Update Student" : "Add Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
