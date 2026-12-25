import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalUsers: 0,
    totalHR: 0,
    totalAdmins: 0,
    totalEmployeesWithLogin: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/admin");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load Admin Dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: "Total Employees", value: stats.totalEmployees, icon: "♙" },
    { title: "Departments", value: stats.totalDepartments, icon: "▤" },
    { title: "Total Users", value: stats.totalUsers, icon: "♧" },
    { title: "HR Users", value: stats.totalHR, icon: "♙" },
    { title: "Admin Users", value: stats.totalAdmins, icon: "♜" },
    {
      title: "Employees With Login",
      value: stats.totalEmployeesWithLogin,
      icon: "✓",
    },
  ];

  return (
    <DashboardLayout role="ADMIN">
      <div className="dashboard-heading">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's what's happening in your organization.</p>
        </div>
        <span className="role-badge">ADMINISTRATOR</span>
      </div>

      {loading ? (
        <p>Loading dashboard statistics...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <>
          <div className="dashboard-cards">
            {cards.map((card) => (
              <div className="dashboard-card" key={card.title}>
                <div className="stat-card-top">
                  <span>{card.title}</span>
                  <span className="stat-icon">{card.icon}</span>
                </div>
                <h2>{card.value}</h2>
                <span className="stat-caption">Organization overview</span>
              </div>
            ))}
          </div>

          <div className="dashboard-welcome-card">
            <h2>Welcome to EMS</h2>
            <p>
              Manage employees, departments and users from your
              central administration dashboard.
            </p>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default AdminDashboard;