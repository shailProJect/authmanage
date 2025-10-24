import DashboardLayout from "../../layouts/DashboardLayout";

export default function FacultyLayout() {
  const sidebarItems = [
    { path: "/faculty", label: "Faculty Home" },
    { path: "/faculty/courses", label: "Courses" },
    { path: "/faculty/attendance", label: "Attendance" },
  ];
  return <DashboardLayout sidebarItems={sidebarItems} />;
}
