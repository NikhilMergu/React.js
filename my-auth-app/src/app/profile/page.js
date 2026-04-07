"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  
  // 1. Initialize with empty strings instead of null/undefined
  const [formData, setFormData] = useState({ name: "", password: "" });
  const [message, setMessage] = useState("");

  // Populate form with current user data on load
  useEffect(() => {
    if (user) {
      // 2. Use || "" to ensure the value is never undefined
      setFormData({ 
        name: user.name || "", 
        password: user.password || "" 
      });
    }
  }, [user]);

  const handleUpdate = (e) => {
    e.preventDefault();

    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const updatedUsers = allUsers.map((u) => {
      if (u.email === user.email) {
        return { ...u, name: formData.name, password: formData.password };
      }
      return u;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    const updatedUser = { ...user, name: formData.name, password: formData.password };
    
    // NOTE: Make sure this key matches what your AuthContext uses! 
    // Usually it's "user", not "loggedInUser".
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setUser(updatedUser);

    setMessage("Profile updated successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto mt-10 p-6 bg-blue  rounded-xl">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Edit Profile</h1>
        
        {message && (
          <div className="mb-4 p-2 bg-green-100 text-green-700 rounded text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email (Cannot Change)</label>
            <input
              type="text"
              value={user?.email || ""}
              disabled
              className="w-full p-2 mt-1 bg-gray-100 border rounded cursor-not-allowed text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              // 3. formData.name is now guaranteed to be a string
              value={formData.name} 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2 mt-1 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">New Password</label>
            <input
              type="password"
              // 4. formData.password is now guaranteed to be a string
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full p-2 mt-1 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
}