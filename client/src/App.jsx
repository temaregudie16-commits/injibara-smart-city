import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider.jsx";
import { useAuth } from "./auth/useAuth.js";
import AppLayout from "./components/AppLayout.jsx";
import PublicLayout from "./components/PublicLayout.jsx";
import PublicHomePage from "./pages/PublicHomePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import DemoPage from "./pages/DemoPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ModulePage from "./pages/ModulePage.jsx";
import UsersPage from "./pages/UsersPage.jsx";
import ContactMessagesPage from "./pages/ContactMessagesPage.jsx";
import ComplaintsPage from "./pages/ComplaintsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { AppearanceProvider } from "./settings/AppearanceProvider.jsx";
import "./styles/system.css";
import "./styles/pages.css";

function UsersRoute() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: "/users" }} />;
  }

  if (!user.permissions?.includes("users:read")) {
    return <Navigate to="/" replace />;
  }

  return <UsersPage />;
}

function ContactMessagesRoute() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: "/contact-messages" }}
      />
    );
  }

  if (!user.permissions?.includes("contacts:read")) {
    return <Navigate to="/" replace />;
  }

  return <ContactMessagesPage />;
}

function ProfileRoute() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: "/profile" }} />;
  }

  return <ProfilePage />;
}

function SettingsRoute() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: "/settings" }} />;
  }

  return <SettingsPage />;
}

function DashboardRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: window.location.pathname }}
      />
    );
  }

  return children;
}

function ApplicationRoutes() {
  return (
    <Routes>
      {/* Public website routes */}
      <Route element={<PublicLayout />}>
        <Route index element={<PublicHomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="demo" element={<DemoPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      {/* Private application routes */}
      <Route element={<AppLayout />}>
        <Route
          path="dashboard"
          element={
            <DashboardRoute>
              <HomePage />
            </DashboardRoute>
          }
        />

        <Route path="profile" element={<ProfileRoute />} />
        <Route path="settings" element={<SettingsRoute />} />
        <Route path="users" element={<UsersRoute />} />
        <Route
          path="contact-messages"
          element={<ContactMessagesRoute />}
        />

        <Route

          path="services/complaints"

          element={<DashboardRoute><ComplaintsPage /></DashboardRoute>}

        />

        <Route
          path="services/:moduleKey"
          element={
            <DashboardRoute>
              <ModulePage />
            </DashboardRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppearanceProvider>
          <ApplicationRoutes />
        </AppearanceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
