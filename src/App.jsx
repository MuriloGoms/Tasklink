import { Home } from "./pages/Home.jsx";
import { Routes, Route } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout.jsx";
import { Login } from "./pages/Login.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
