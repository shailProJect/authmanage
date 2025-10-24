import DashboardLayout from "../../layouts/DashboardLayout";

export default function UserLayout() {
  const sidebarItems = [
    { path: "/user", label: "User Home" },
    { path: "/user/profile", label: "Profile" },
    { path: "/user/settings", label: "Settings" },
  ];
  return <DashboardLayout sidebarItems={sidebarItems} />;
}
