import React from "react";
import { useNavigate } from "react-router-dom";
import { useRole } from "../../context/RoleContext";


import "./RoleSelection.css";

const RoleSelection = () => {
  const navigate = useNavigate();
  const { setActiveRole } = useRole();

  const handleSelect = (role) => {
    setActiveRole(role); // store globally
    navigate(`/${role}`);
  };

  return (
    <div className="role-wrapper">
      <div className="role-card">
        <h1 className="brand">Hospital Manager</h1>
        <p className="tagline">Manage care. Simple, fast, unified.</p>
      </div>

      <div className="login-card">
        <h2 className="login-title">Continue as</h2>
        <div className="role-buttons">
          <button className="role-btn doctor" onClick={() => handleSelect("doctor")}>
            Doctor
          </button>
          <button className="role-btn patient" onClick={() => handleSelect("patient")}>
            Patient
          </button>
          <button className="role-btn nurse" onClick={() => handleSelect("nurse")}>
            Nurse
          </button>
          <button className="role-btn admin" onClick={() => handleSelect("admin")}>
            Admin
          </button>
        </div>
        <p className="info-note">Single Page App • Fast navigation • No reloads</p>
      </div>
    </div>
  );
};

export default RoleSelection;
