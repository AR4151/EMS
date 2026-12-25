import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    salary: "",
    joiningDate: "",
    departmentId: ""
  });

  const employeeListPath =
    role === "HR" ? "/hr/employees" : "/admin/employees";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [employeeResponse, departmentResponse] =
          await Promise.all([
            api.get(`/employees/${id}`),
            api.get("/departments")
          ]);

        const employee = employeeResponse.data;

        setFormData({
          firstName: employee.firstName || "",
          lastName: employee.lastName || "",
          email: employee.email || "",
          phone: employee.phone || "",
          salary: employee.salary ?? "",
          joiningDate: employee.joiningDate || "",
          departmentId: employee.department?.id?.toString() || ""
        });

        setDepartments(departmentResponse.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load employee details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSaving(true);

      const employeeData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        salary: Number(formData.salary),
        joiningDate: formData.joiningDate,
        department: formData.departmentId
          ? { id: Number(formData.departmentId) }
          : null
      };

      await api.put(`/employees/${id}`, employeeData);

      alert("Employee updated successfully!");
      navigate(employeeListPath);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update employee."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout role={role}>
        <p>Loading employee details...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role={role}>
      <div className="dashboard-heading">
        <div>
          <h1>Edit Employee</h1>
          <p>Update employee information.</p>
        </div>

        <button
          className="secondary-button"
          onClick={() => navigate(employeeListPath)}
        >
          Back to Employees
        </button>
      </div>

      <div className="employee-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section-title">
            <h3>Personal Information</h3>
            <p>Update the employee's basic details.</p>
          </div>

          <div className="employee-form-grid">
            <div className="form-group">
              <label>First Name *</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name *</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-section-title">
            <h3>Employment Information</h3>
            <p>Update salary, joining date and department.</p>
          </div>

          <div className="employee-form-grid">
            <div className="form-group">
              <label>Salary *</label>
              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Joining Date *</label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                name="departmentId"
                value={formData.departmentId}
                onChange={handleChange}
              >
                <option value="">Select Department</option>

                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.departmentName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="error-message">{error}</div>
          )}

          <div className="employee-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate(employeeListPath)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Employee"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default EditEmployee;