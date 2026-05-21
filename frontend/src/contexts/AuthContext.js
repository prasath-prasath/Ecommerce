import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = async (email, password) => {
    if (!email || !password) {
      throw new Error("Please enter both email and password.");
    }
    const userName = email.split("@")[0];
    const loggedInUser = { name: userName, email, role: "customer" };
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (name, email, password) => {
    if (!name || !email || !password) {
      throw new Error("Please fill in all fields.");
    }
    const registeredUser = { name, email, role: "customer" };
    setUser(registeredUser);
    return registeredUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
