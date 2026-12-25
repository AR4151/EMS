import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function DepartmentManagement() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const response = await api.get("/departments");
      setDepartments(response.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load departments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const resetForm = () => {
    setDepartmentName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!departmentName.trim()) {
      alert("Please enter a department name.");
      return;
    }

    const departmentData = {
      departmentName: departmentName.trim(),
      description: description.trim()
    };

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/departments/${editingId}`, departmentData);
        alert("Department updated successfully!");
      } else {
        await api.post("/departments", departmentData);
        alert("Department added successfully!");
      }

      resetForm();
      await fetchDepartments();
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to save department."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (department) => {
    setEditingId(department.id);
    setDepartmentName(department.departmentName);
    setDescription(department.description || "");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/departments/${id}`);
      setDepartments((previous) =>
        previous.filter((department) => department.id !== id)
      );
      alert("Department deleted successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to delete department. It may have employees assigned to it."
      );
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="dashboard-heading">
        <div>
          <h1>Department Management</h1>
          <p>Manage your organization's departments.</p>
        </div>
      </div>

      <div className="employee-management-card">
        <h2>{editingId ? "Edit Department" : "Add New Department"}</h2>

        <form onSubmit={handleSubmit} className="employee-form-grid">
          <div className="form-group">
            <label>Department Name</label>
            <input
              type="text"
              placeholder="Enter department name"
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="Enter department description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="employee-form-actions">
            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Department"
                : "Add Department"}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="employee-management-card">
        <h2>All Departments</h2>

        {loading ? (
          <p>Loading departments...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : departments.length === 0 ? (
          <p>No departments found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Department Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {departments.map((department) => (
                  <tr key={department.id}>
                    <td>{department.id}</td>
                    <td>{department.departmentName}</td>
                    <td>{department.description || "-"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(department)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(department.id)}
                        >
                          Delete
                        </button>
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

export default DepartmentManagement;