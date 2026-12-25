import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import HRDashboard from "./pages/HRDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import DepartmentManagement from "./pages/DepartmentManagement";
import UserManagement from "./pages/UserManagement";
import EmployeeProfile from "./pages/EmployeeProfile";

// Protect routes based on login and user role
function ProtectedRoute({ allowedRoles, children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

// Unauthorized page
function Unauthorized() {
  return (
    <div>
      <h1>403 - Access Denied</h1>
      <p>You are not authorized to access this page.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* HR Dashboard */}
        <Route
          path="/hr/dashboard"
          element={
            <ProtectedRoute allowedRoles={["HR"]}>
              <HRDashboard />
            </ProtectedRoute>
          }
        />

        {/* Employee Dashboard */}
        <Route
          path="/employee/dashboard"
          element={
            <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Employee Management */}
        <Route
          path="/admin/employees"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <EmployeeManagement />
            </ProtectedRoute>
          }
        />

        {/* HR Employee Management */}
        <Route
          path="/hr/employees"
          element={
            <ProtectedRoute allowedRoles={["HR"]}>
              <EmployeeManagement />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}
        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/employees/add"
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "HR"]}>
            <AddEmployee />
            </ProtectedRoute>
        }
        />
        {/* Admin Edit Employee */}
        <Route
          path="/admin/employees/edit/:id"
          element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <EditEmployee />
    </ProtectedRoute>
     }
     />

        {/* HR Edit Employee */}                
        <Route
          path="/hr/employees/edit/:id"
          element={
    <ProtectedRoute allowedRoles={["HR"]}>
      <EditEmployee />
    </ProtectedRoute>
    }
    />

    {/* Department Management - Admin */}
        <Route
            path="/admin/departments"
            element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                    <DepartmentManagement />
                </ProtectedRoute>
            }
        />

        {/* Department Management - HR */}
        <Route
            path="/hr/departments"
            element={
                <ProtectedRoute allowedRoles={["HR"]}>
                    <DepartmentManagement />
                </ProtectedRoute>
            }
        />
        {/* User Management - Admin Only */}
        <Route
            path="admin/users"
            element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <UserManagement/>
                </ProtectedRoute>
            }
        />
        {/* Employee Profile - Employee Only */}
        <Route
            path="/employee/profile"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                  <EmployeeProfile/>
              </ProtectedRoute>
            }
        />

    </Routes>
    </BrowserRouter>
  );
}

export default App;