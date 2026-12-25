import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalUsers: 0,
    totalHR: 0,
    totalAdmins: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await api.get("/dashboard/stats");
        setStats(response.data);
      } catch (err) {
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) return <h2>Loading dashboard...</h2>;
  if (error) return <p>{error}</p>;

  const cards = [
    { title: "Total Employees", value: stats.totalEmployees },
    { title: "Total Departments", value: stats.totalDepartments },
    { title: "Total Users", value: stats.totalUsers },
    { title: "HR Users", value: stats.totalHR },
    { title: "Admin Users", value: stats.totalAdmins },
  ];

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;