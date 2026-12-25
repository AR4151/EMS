import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function EmployeeDashboard() {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployeeProfile = async () => {
      try {
        const response = await api.get("/dashboard/employee");
        setEmployee(response.data);
      } catch (err) {
        setError("Unable to load your employee profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeProfile();
  }, []);

  return (
    <DashboardLayout role="EMPLOYEE">
      <div className="dashboard-heading">
        <div>
          <h1>My Dashboard</h1>
          <p>Welcome! Here's your employment information.</p>
        </div>
        <span className="role-badge">EMPLOYEE</span>
      </div>

      {loading ? (
        <p>Loading your profile...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : employee ? (
        <div className="dashboard-welcome-card employee-profile">
          <div className="profile-heading">
            <div className="profile-avatar">
              {employee.firstName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2>
                {employee.firstName} {employee.lastName}
              </h2>
              <p>{employee.email}</p>
            </div>
          </div>

          <div className="profile-details">
            <div>
              <span>Employee ID</span>
              <strong>{employee.id}</strong>
            </div>

            <div>
              <span>Phone</span>
              <strong>{employee.phone || "Not provided"}</strong>
            </div>

            <div>
              <span>Department</span>
              <strong>
                {employee.department?.departmentName || "Not assigned"}
              </strong>
            </div>

            <div>
              <span>Joining Date</span>
              <strong>{employee.joiningDate || "Not provided"}</strong>
            </div>

            <div>
              <span>Salary</span>
              <strong>
                {employee.salary != null
                  ? `₹${employee.salary.toLocaleString("en-IN")}`
                  : "Not provided"}
              </strong>
            </div>
          </div>
        </div>
      ) : (
        <p>Employee profile not found.</p>
      )}
    </DashboardLayout>
  );
}

export default EmployeeDashboard;