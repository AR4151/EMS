import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function HRDashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/hr");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load HR Dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <DashboardLayout role="HR">
      <div className="dashboard-heading">
        <div>
          <h1>HR Dashboard</h1>
          <p>Welcome back! Here's your workforce overview.</p>
        </div>
        <span className="role-badge">HR MANAGEMENT</span>
      </div>

      {loading ? (
        <p>Loading dashboard statistics...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <>
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <div className="stat-card-top">
                <span>Total Employees</span>
                <span className="stat-icon">♙</span>
              </div>
              <h2>{stats.totalEmployees}</h2>
              <span className="stat-caption">Employees in organization</span>
            </div>

            <div className="dashboard-card">
              <div className="stat-card-top">
                <span>Total Departments</span>
                <span className="stat-icon">▤</span>
              </div>
              <h2>{stats.totalDepartments}</h2>
              <span className="stat-caption">Organization departments</span>
            </div>
          </div>

          <div className="dashboard-welcome-card">
            <h2>Workforce Overview</h2>
            <p>
              Manage employee information and department operations
              from your HR dashboard.
            </p>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default HRDashboard;