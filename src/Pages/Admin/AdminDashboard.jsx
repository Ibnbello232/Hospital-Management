import React from "react";
import PageContainer from "../../components/Layout/PageContainer";
import "./AdminDashboard.css";


const AdminDashboard = () => {
  return (
    <PageContainer>
      <h1 className="title">Admin Dashboard</h1>
      <div className="grid">
        <div className="card">Manage Users</div>
        <div className="card">Appointments</div>
        <div className="card">Billing</div>
        <div className="card">Reports</div>
      </div>
    </PageContainer>
  );
};

export default AdminDashboard;
