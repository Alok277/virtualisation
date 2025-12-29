import { createContext, useContext, useEffect, useState } from "react";
import api from "../apis/axios";
import { LOGOUT, REFRESH } from "../apis/endPoints";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [hasTriedRefresh, setHasTriedRefresh] = useState(false);

  useEffect(() => {
    const restoreAuth = async () => {
      // if (!window.__AUTH_TOKEN__) {
      //   setLoading(false);
      //   return;
      // }
      try {
        const res = await api.post(REFRESH);
        setToken(res.data.token);
        window.__AUTH_TOKEN__ = res.data.token;
        setUser(res.data.user);
      } catch (err) {
        // DO NOTHING ❗
        // User is simply not logged in
      } finally {
        setHasTriedRefresh(true);
        setLoading(false);
      }
    };

    restoreAuth();
  }, []);

  const login = (jwt) => {
    setToken(jwt);
    window.__AUTH_TOKEN__ = jwt;
  };

  const logout = async () => {
    await api.post(LOGOUT);
    setToken(null);
    setUser(null);
    window.__AUTH_TOKEN__ = null;
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        token,
        login,
        logout,
        loading,
        setUser,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
