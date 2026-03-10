import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/login-page";
import DashboardLayout from "./layouts/dashboard-layout";
import EmployeeDashboard from "./pages/employee-dashboard";
import MarkAttendance from "./pages/mark-attendance";
import AttendanceHistory from "./pages/attendance-history";
import LeaveApplication from "./pages/leave-application";
import LeaveStatus from "./pages/leave-status";
import Reports from "./pages/reports";
import Settings from "./pages/settings";
import AdminDashboard from "./pages/admin-dashboard";
import NotFound from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      { index: true, Component: EmployeeDashboard },
      { path: "mark-attendance", Component: MarkAttendance },
      { path: "attendance-history", Component: AttendanceHistory },
      { path: "leave-application", Component: LeaveApplication },
      { path: "leave-status", Component: LeaveStatus },
      { path: "reports", Component: Reports },
      { path: "settings", Component: Settings },
    ],
  },
  {
    path: "/admin",
    Component: DashboardLayout,
    children: [
      { index: true, Component: AdminDashboard },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
