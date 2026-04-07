"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // 1. Initial Load: Check localStorage for an existing session
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // 2. Login Function
  const login = (email, password) => {
    // Get all registered users
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    
    // Find matching user
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      // Force admin role if the email matches your admin email
      if (foundUser.email === "admin@gmail.com") {
        foundUser.role = "admin";
      } else {
        foundUser.role = "user";
      }

      // Update State and LocalStorage
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));

      // Redirect based on role
      if (foundUser.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
      return true;
    } else {
      alert("Invalid credentials");
      return false;
    }
  };

  // 3. Logout Function
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);