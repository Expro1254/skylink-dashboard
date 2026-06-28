import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Auth from "./pages/Auth";
import DashboardOverview from "./pages/DashboardOverview";
import DigitalTwin from "./pages/DigitalTwin";
import HealthPrediction from "./pages/HealthPrediction";
import HelpCenter from "./pages/HelpCenter";
import ModelEvaluation from "./pages/ModelEvaluation";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import UploadDataset from "./pages/UploadDataset";
import { defaultDashboardData } from "./data/mockTelemetry";

const CURRENT_USER_KEY = "skylink_current_user";
const DASHBOARD_DATA_KEY = "skylink_dashboard_data";

function getSavedDashboardData() {
  const savedData = localStorage.getItem(DASHBOARD_DATA_KEY);

  if (!savedData) {
    return defaultDashboardData;
  }

  try {
    return JSON.parse(savedData);
  } catch {
    localStorage.removeItem(DASHBOARD_DATA_KEY);
    return defaultDashboardData;
  }
}

export default function App() {
  const savedUser = localStorage.getItem(CURRENT_USER_KEY);

  const [currentUser, setCurrentUser] = useState(
    savedUser ? JSON.parse(savedUser) : null
  );

  const [activePage, setActivePage] = useState("dashboard");
  const [dashboardData, setDashboardData] = useState(getSavedDashboardData);

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleDashboardDataChange = (newData) => {
    setDashboardData(newData);
    localStorage.setItem(DASHBOARD_DATA_KEY, JSON.stringify(newData));
  };

  const handleLogout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
    setActivePage("dashboard");
  };

  const handleResetDataset = () => {
    localStorage.removeItem(DASHBOARD_DATA_KEY);
    setDashboardData({ ...defaultDashboardData });
    setActivePage("dashboard");
    alert("Dataset reset to built-in demo data.");
  };

  const renderPage = () => {
    switch (activePage) {
      case "upload":
        return (
          <UploadDataset
            dashboardData={dashboardData}
            setDashboardData={handleDashboardDataChange}
            setActivePage={setActivePage}
          />
        );

      case "prediction":
        return <HealthPrediction dashboardData={dashboardData} />;

      case "digitalTwin":
        return <DigitalTwin dashboardData={dashboardData} />;

      case "evaluation":
        return <ModelEvaluation dashboardData={dashboardData} />;

      case "reports":
        return <Reports dashboardData={dashboardData} />;

      case "settings":
        return (
          <Settings
            dashboardData={dashboardData}
            onResetDataset={handleResetDataset}
          />
        );

      case "help":
        return <HelpCenter />;

      default:
        return (
          <DashboardOverview
            dashboardData={dashboardData}
            setActivePage={setActivePage}
          />
        );
    }
  };

  if (!currentUser) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

 return (
  <div className="dashboard-viewport">
    <div className="dashboard-scale-responsive flex min-h-screen bg-[#0B0F19] text-white">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        currentUser={currentUser}
        onLogout={handleLogout}
        dashboardData={dashboardData}
      />

      {renderPage()}
    </div>
  </div>
);
}