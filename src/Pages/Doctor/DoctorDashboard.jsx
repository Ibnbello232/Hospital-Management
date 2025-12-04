import React from "react";
import PageContainer from "../../components/Layout/PageContainer";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  return (
    <PageContainer>
      <h1 className="title">Doctor Dashboard</h1>
      <div className="grid">
        <div className="card">Today’s Appointments</div>
        <div className="card">Patient Records</div>
        <div className="card">Prescriptions</div>
        <div className="card">Messages</div>
      </div>
    </PageContainer>
  );
};

export default DoctorDashboard;
