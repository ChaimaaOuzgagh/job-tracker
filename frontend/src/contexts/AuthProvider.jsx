import { useState } from "react";
import { getToken, removeToken, setToken } from "../utils/tokenStorage";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(() => getToken());
  const isAuthenticated = !!authToken;

  const login = (token) => {
    setToken(token);
    setAuthToken(token);
  };
  const logout = () => {
    removeToken();
    setAuthToken(null);
  };
  return (
    <AuthContext.Provider value={{ authToken, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
