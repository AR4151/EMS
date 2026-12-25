import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function EmployeeManagement() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const employeeListPath =
    role === "HR" ? "/hr/employees" : "/admin/employees";

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const response = await api.get("/employees");

      setEmployees(response.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load employees."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    return (
      `${employee.firstName} ${employee.lastName}`
        .toLowerCase()
        .includes(searchText) ||
      employee.email?.toLowerCase().includes(searchText)
    );
  });

  const handleDelete = async (id) => {
    if (role !== "ADMIN") return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/employees/${id}`);

      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );

      alert("Employee deleted successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete employee."
      );
    }
  };

  const handleEdit = (id) => {
    navigate(
      role === "HR"
        ? `/hr/employees/edit/${id}`
        : `/admin/employees/edit/${id}`
    );
  };

  const handleAddEmployee = () => {
    navigate("/employees/add");
  };

  return (
    <DashboardLayout role={role}>
      <div className="dashboard-heading">
        <div>
          <h1>Employee Management</h1>
          <p>Manage and view all employee records.</p>
        </div>

        <button
          className="primary-button"
          onClick={handleAddEmployee}
        >
          + Add Employee
        </button>
      </div>

      <div className="employee-management-card">
        <div className="employee-toolbar">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>
            Total Employees: {filteredEmployees.length}
          </span>
        </div>

        {loading ? (
          <p>Loading employees...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : filteredEmployees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>

                    <td>
                      {employee.firstName} {employee.lastName}
                    </td>

                    <td>{employee.email}</td>

                    <td>{employee.phone || "-"}</td>

                    <td>
                      {employee.department?.departmentName || "-"}
                    </td>

                    <td>{employee.salary ?? "-"}</td>

                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(employee.id)}
                        >
                          Edit
                        </button>

                        {role === "ADMIN" && (
                          <button
                            className="delete-button"
                            onClick={() => handleDelete(employee.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default EmployeeManagement;