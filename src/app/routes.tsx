import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "../shared/layout/AppLayout";
import { LoginPage } from "../pages/LoginPage/LoginPage";
import { ProfilePage } from "../pages/ProfilePage/ProfilePage";
import { SchedulePage } from "../pages/SchedulePage/SchedulePage";
import { AttendancePage } from "../pages/AttendancePage/AttendancePage";
import { DepartmentPage } from "../pages/DepartmentPage/DepartmentPage";
import { OrganizationPage } from "../pages/OrganizationPage/OrganizationPage";
import { SettingsPage } from "../pages/SettingsPage/SettingsPage";
import { SpecPage } from "../pages/SpecPage/SpecPage";
import { AssistantPage } from "../pages/AssistantPage/AssistantPage";
import { PresentationPage } from "../pages/PresentationPage/PresentationPage";
import { useAppSelector } from "./store";

function ProtectedRoutes() {
  const isAuth = useAppSelector((s) => s.auth.isAuthenticated);
  if (!isAuth) return <Navigate to="/login" replace />;
  return <AppLayout />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/presentation" element={<PresentationPage />} />
      <Route element={<ProtectedRoutes />}>
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/department" element={<DepartmentPage />} />
        <Route path="/organization" element={<OrganizationPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/spec" element={<SpecPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
