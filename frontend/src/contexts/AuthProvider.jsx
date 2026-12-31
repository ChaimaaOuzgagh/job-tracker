import { useLayoutEffect, useState, useCallback } from "react";
import { getToken, removeToken, setToken } from "../utils/tokenStorage";
import { AuthContext } from "./AuthContext";
import api from "../services/api";

const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(() => getToken());
  const isAuthenticated = !!authToken;
  const login = (token) => {
    setToken(token);
    setAuthToken(token);
  };
  const logout = useCallback(() => {
    removeToken();
    setAuthToken(null);
  }, []);

  useLayoutEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        const authorization = error.config?.headers?.Authorization;
        const currentToken = getToken();

        if (
          error.response?.status === 401 &&
          !error.config?.url?.includes("/api/auth/") &&
          currentToken &&
          authorization === `Bearer ${currentToken}`
        ) {
          logout();
        }
        return Promise.reject(error);
      },
    );
    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, [logout]);

  return (
    <AuthContext.Provider value={{ authToken, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
