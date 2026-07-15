import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import ProtectedRoute from "../components/common/ProtectedRoute";
import PublicRoute from "../components/common/PublicRoute";
import Layout from "../components/layout/Layout";


function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<PublicRoute>
            <Login />
          </PublicRoute>} />

      <Route path="/register" element={<PublicRoute>
            <Register />
          </PublicRoute>} />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      </Route>
    </Routes>
  );
}

export default AppRoutes;