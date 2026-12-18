import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>StudentMS</h2>

      <p className="menu-title">MENU</p>

      <NavLink to="/" className="menu-link">
        Dashboard
      </NavLink>

      <NavLink to="/add-student" className="menu-link">
        Add Student
      </NavLink>

      <NavLink to="/all-students" className="menu-link">
        All Students
      </NavLink>
    </div>
  );
}

export default Sidebar;