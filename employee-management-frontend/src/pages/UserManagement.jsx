import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

function UserManagement() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const role = user?.role;

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [userRole, setUserRole] = useState("EMPLOYEE");

    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const response = await api.get("/users");

            setUsers(response.data);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load users."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const resetForm = () => {
        setUsername("");
        setEmail("");
        setPassword("");
        setUserRole("EMPLOYEE");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username.trim() || !email.trim()) {
            alert("Please enter username and email.");
            return;
        }

        if (!editingId && !password.trim()) {
            alert("Please enter a password for the new user.");
            return;
        }

        const userData = {
            username: username.trim(),
            email: email.trim(),
            role: userRole
        };

        if (password.trim()) {
            userData.password = password;
        }

        try {
            setSaving(true);

            if (editingId) {
                await api.put(`/users/${editingId}`, userData);
                alert("User updated successfully!");
            } else {
                await api.post("/users", userData);
                alert("User created successfully!");
            }

            resetForm();
            await fetchUsers();
        } catch (err) {
            alert(
                err.response?.data?.message || "Failed to save user."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (selectedUser) => {
        setEditingId(selectedUser.id);
        setUsername(selectedUser.username);
        setEmail(selectedUser.email);
        setUserRole(selectedUser.role);
        setPassword("");
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this user account?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/users/${id}`);

            setUsers((previous) =>
                previous.filter((user) => user.id !== id)
            );

            alert("User deleted successfully!");
        } catch (err) {
            alert(
                err.response?.data?.message || "Failed to delete user."
            );
        }
    };

    const filteredUsers = users.filter((user) => {
        const searchText = search.toLowerCase();

        return (
            user.username?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText) ||
            user.role?.toLowerCase().includes(searchText)
        );
    });

    return (
        <DashboardLayout role={role}>
            <div className="dashboard-heading">
                <div>
                    <h1>User Management</h1>
                    <p>Manage system login accounts and user roles.</p>
                </div>
            </div>

            <div className="employee-management-card">
                <h2>
                    {editingId ? "Edit User" : "Create New User"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="employee-form-grid"
                >
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Password
                            {editingId && " (Leave blank to keep current password)"}
                        </label>

                        <input
                            type="password"
                            placeholder={
                                editingId
                                    ? "Enter new password (optional)"
                                    : "Enter password"
                            }
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required={!editingId}
                        />
                    </div>

                    <div className="form-group">
                        <label>User Role</label>
                        <select
                            value={userRole}
                            onChange={(e) =>
                                setUserRole(e.target.value)
                            }
                        >
                            <option value="ADMIN">ADMIN</option>
                            <option value="HR">HR</option>
                            <option value="EMPLOYEE">EMPLOYEE</option>
                        </select>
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
                                    ? "Update User"
                                    : "Create User"}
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
                <h2>All Users</h2>

                <div className="employee-toolbar">
                    <input
                        type="text"
                        placeholder="Search by username, email or role..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <span>Total Users: {filteredUsers.length}</span>
                </div>

                {loading ? (
                    <p>Loading users...</p>
                ) : error ? (
                    <p className="error-message">{error}</p>
                ) : filteredUsers.length === 0 ? (
                    <p>No users found.</p>
                ) : (
                    <div className="table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.role}</td>
                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="edit-button"
                                                    onClick={() =>
                                                        handleEdit(user)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(user.id)
                                                    }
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

export default UserManagement;