import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import PageLoader from "./components/loader/PageLoader";
import Layout from "./layout/Layout";
import DashboardPage from "./pages/DashboardPage";
import DemandesPage from "./pages/DemandesPage";
import ProfilePage from "./components/profile-page/profile-page";
import UsersPage from "./pages/UsersPage";
import AgencesPage from "./pages/AgencesPage";
import StatistiquesPage from "./pages/StatistiquesPage";
import NotificationsPage from "./pages/NotificationsPage";
import FormsListPage from "./pages/FormListPage/FormsListPage";
import FormPage from "./pages/FormPage/index"
import FormBuilder from "./pages/FormBuilder/FormBuilder";

function App() {
  const { initialized } = useAuth();


  if (!initialized) {
    return <PageLoader message="Connexion en cours..." />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/form" element={<FormPage />} />
        <Route path="/forms/:id" element={<FormPage />} />

        {/* Form builder – full‑page editor with its own top navbar */}
        <Route path="/formulaires/nouveau" element={<FormBuilder />} />
        <Route path="/formulaires/editer/:lien" element={<FormBuilder />} />

        {/* Protected routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/demandes" element={<DemandesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/agences" element={<AgencesPage />} />
          <Route path="/statistiques" element={<StatistiquesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/formulaires" element={<FormsListPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
