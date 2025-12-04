import React from "react";
import PageContainer from "../../components/Layout/PageContainer";
import "./PatientDashboard.css";

const PatientDashboard = () => {
  return (
    <PageContainer>
      <h1 className="title">Patient Dashboard</h1>
      <div className="grid">
        <div className="card">Upcoming Visits</div>
        <div className="card">Medical History</div>
        <div className="card">Bills</div>
        <div className="card">Support</div>
      </div>
    </PageContainer>
  );
};

export default PatientDashboard;
