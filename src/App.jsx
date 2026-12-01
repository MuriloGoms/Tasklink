import { Routes, Route, Navigate } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx";
import { ProtectedRoute } from "./routes/ProtectedRoute.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { Login } from "./pages/Login.jsx";
import { Home } from "./pages/Home.jsx";
import SearchMission from "./pages/SearchMission.jsx";
import { MyMission } from "./pages/MyMission.jsx";
import { Wallet } from "./pages/Wallet.jsx";
import { Historic } from "./pages/Historic.jsx";
import { Social } from "./pages/Social.jsx";
import { Message } from "./pages/Message.jsx";
import { Ranking } from "./pages/Ranking.jsx";
import { Reward } from "./pages/Reward.jsx";
import { Subscription } from "./pages/Subscription.jsx";
import { Profile } from "./pages/Profile.jsx";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Todas as telas internas exigem login */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/search-mission" element={<SearchMission />} />
          <Route path="/my-mission" element={<MyMission />} />
          <Route path="/Wallet" element={<Wallet />} />
          <Route path="/Historic" element={<Historic />} />
          <Route path="/Friends" element={<Social />} />
          <Route path="/Message" element={<Message />} />
          <Route path="/Ranking" element={<Ranking />} />
          <Route path="/Reward" element={<Reward />} />
          <Route path="/Plans" element={<Subscription />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
