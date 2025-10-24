import DashboardLayout from "../../layouts/DashboardLayout";

export default function AdminLayout() {
  const sidebarItems = [
    { path: "/admin", label: "Admin Home" },
    { path: "/admin/users", label: "Manage Users" },
    { path: "/admin/reports", label: "Reports" },
  ];
  return <DashboardLayout sidebarItems={sidebarItems} />;
}
