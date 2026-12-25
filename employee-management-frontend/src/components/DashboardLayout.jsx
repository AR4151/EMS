import { NavLink, useNavigate } from "react-router-dom";

function DashboardLayout({ children, role }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const menuItems = {
    ADMIN: [
      { label: "Dashboard", path: "/admin/dashboard", icon: "▦" },
      { label: "Employees", path: "/admin/employees", icon: "♙" },
      { label: "Departments", path: "/admin/departments", icon: "▤" },
      { label: "Users", path: "/admin/users", icon: "♧" },
    ],
    HR: [
      { label: "Dashboard", path: "/hr/dashboard", icon: "▦" },
      { label: "Employees", path: "/hr/employees", icon: "♙" },
      { label: "Departments", path: "/hr/departments", icon: "▤" },
    ],
    EMPLOYEE: [
      { label: "My Dashboard", path: "/employee/dashboard", icon: "▦" },
      { label: "My Profile", path: "/employee/profile", icon: "♙" },
    ],
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const displayName = user?.username || user?.email || "User";

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">E</div>
          <div>
            <h2>EMS</h2>
            <span>Employee Management</span>
          </div>
        </div>

        <div className="sidebar-section-title">MAIN MENU</div>

        <nav className="sidebar-menu">
          {(menuItems[role] || []).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <strong>{displayName}</strong>
              <span>{role}</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="topbar-label">EMPLOYEE MANAGEMENT SYSTEM</span>
          </div>

          <div className="topbar-user">
            <span>{displayName}</span>
            <div className="user-avatar small">
              {displayName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <section className="page-content">
          {children}
        </section>
      </main>
    </div>
  );
}

export default DashboardLayout;