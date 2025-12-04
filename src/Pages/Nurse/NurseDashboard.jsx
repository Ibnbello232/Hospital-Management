import React from "react";
import PageContainer from "../../components/Layout/PageContainer";
import "./NurseDashboard.css";

const NurseDashboard = () => {
  return (
    <PageContainer>
      <h1 className="title">Nurse Dashboard</h1>
      <div className="grid">
        <div className="card">Ward Rounds</div>
        <div className="card">Medication Schedule</div>
        <div className="card">Patient Monitoring</div>
        <div className="card">Inventory</div>
      </div>
    </PageContainer>
  );
};

export default NurseDashboard;
