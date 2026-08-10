import { Home } from "./pages/Home.jsx";
import { Routes, Route, Navigate, replace } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx";
import { Login } from "./pages/Login.jsx";
import { ProtectedRoute } from "./routes/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace/>} />

      <Route element={<DashboardLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={
          <ProtectedRoute >
            <Home />
          </ProtectedRoute>
        } />
      </Route>
    </Routes>
  );
}

export default App;
