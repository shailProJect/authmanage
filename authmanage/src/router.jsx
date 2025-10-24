import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "./pages/admin/AdminLayout";
import FacultyLayout from "./pages/faculty/FacultyLayout";
import UserLayout from "./pages/user/UserLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminHome from "./pages/admin/AdminHome";
import FacultyHome from "./pages/faculty/FacultyHome";
import UserHome from "./pages/user/UserHome";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminHome />} />
          <Route path="users" element={<div>Manage Users</div>} />
          <Route path="reports" element={<div>Reports Section</div>} />
        </Route>

        {/* FACULTY */}
        <Route
          path="/faculty"
          element={
            <ProtectedRoute allowedRoles={["ROLE_FACULTY"]}>
              <FacultyLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<FacultyHome />} />
          <Route path="courses" element={<div>Courses List</div>} />
          <Route path="attendance" element={<div>Attendance Section</div>} />
        </Route>

        {/* USER */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["ROLE_USER"]}>
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<UserHome />} />
          <Route path="profile" element={<div>User Profile</div>} />
          <Route path="settings" element={<div>Settings</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
