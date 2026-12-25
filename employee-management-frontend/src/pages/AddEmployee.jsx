import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function AddEmployee() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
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

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await api.get("/departments");
        setDepartments(response.data);
      } catch (err) {
        setError("Unable to load departments.");
      }
    };

    fetchDepartments();
  }, []);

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
      setLoading(true);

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

      await api.post("/employees", employeeData);

      alert("Employee added successfully!");

      navigate(
        role === "HR" ? "/hr/employees" : "/admin/employees"
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to add employee. Please check the details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="dashboard-heading">
        <div>
          <h1>Add New Employee</h1>
          <p>Enter employee information to create a new record.</p>
        </div>

        <button
          className="secondary-button"
          onClick={() =>
            navigate(role === "HR" ? "/hr/employees" : "/admin/employees")
          }
        >
          Back to Employees
        </button>
      </div>

      <div className="employee-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section-title">
            <h3>Personal Information</h3>
            <p>Enter the employee's basic details.</p>
          </div>

          <div className="employee-form-grid">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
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
                placeholder="Enter email address"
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
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-section-title">
            <h3>Employment Information</h3>
            <p>Enter salary, joining date and department.</p>
          </div>

          <div className="employee-form-grid">
            <div className="form-group">
              <label>Salary *</label>
              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="Enter salary"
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
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="employee-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                navigate(role === "HR" ? "/hr/employees" : "/admin/employees")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default AddEmployee;