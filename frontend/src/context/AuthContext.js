import { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginService,
  logout as logoutService,
  register as registerService,
  getProfile,
} from "../services/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  const checkAuth = async () => {
    try {
      const response = await getProfile();

      setUser(response.data);
      setIsAuthenticated(true);
    } catch (error) {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // Register User
  const register = async (userData) => {
    const response = await registerService(userData);
    return response;
  };

  // Login User
  const login = async (credentials) => {
    const response = await loginService(credentials);

    setUser(response.data);
    setIsAuthenticated(true);

    return response;
  };

  // Logout User
  const logout = async () => {
    const response = await logoutService();

    setUser(null);
    setIsAuthenticated(false);

    return response;
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    register,
    login,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
