import { Home } from "./pages/Home.jsx";
import { Routes, Route, Navigate, replace } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx";
import { Login } from "./pages/Login.jsx";
import { ProtectedRoute } from "./routes/ProtectedRoute.jsx";
import SearchMission from "./pages/SearchMission.jsx";
import { MyMission } from "./pages/MyMission.jsx";
import { Wallet } from "./pages/Wallet.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        <Route element={<DashboardLayout />}>
          <Route path="/Search_Mission" element={<SearchMission />} />
          <Route path="/My_Mission" element={<MyMission />} />
          <Route path="/Wallet" element={<Wallet />} />
          <Route path="/Historic" />
          <Route path="/Friends" />
          <Route path="/Message" />
          <Route path="/Ranking" />
          <Route path="/Reward" />
          <Route path="/Plans" />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
