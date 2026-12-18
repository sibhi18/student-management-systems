import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Components/sidenavbar";
import Navbar from "./Components/navbar";

import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudents";
import AllStudents from "./pages/AllStudents";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="layout">

        <Sidebar />

        <div className="main-section">
          <Navbar />

          <div className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add-student" element={<AddStudent />} />
              <Route path="/all-students" element={<AllStudents />} />
            </Routes>
          </div>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;