"use client";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // 1. Get the list of all registered users to display in the table
    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(allUsers);

    // 2. SELF-CORRECTION LOGIC (Optional but helpful for your current issue)
    // If the logged-in user's email is admin@gmail.com, force the role to 'admin'
    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (currentUser.email === "admin@gmail.com" && currentUser.role !== "admin") {
        currentUser.role = "admin";
        localStorage.setItem("user", JSON.stringify(currentUser));
        // Reload once to let ProtectedRoute see the new role
        window.location.reload();
    }
  }, []);

  const deleteUser = (email) => {
    const updated = users.filter(u => u.email !== email);
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
  };

  return (
    /* The adminOnly prop checks localStorage.getItem("user") for role === "admin" */
    <ProtectedRoute adminOnly>
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6 text-gray-800">Admin Panel: User Management</h1>
          
          <div className="bg-white shadow-md rounded-lg overflow-hidden border">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200 text-gray-700 uppercase text-sm">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.email} className="border-t hover:bg-gray-50 transition">
                      <td className="p-4 text-gray-900 font-medium">{u.name}</td>
                      <td className="p-4 text-gray-600">{u.email}</td>
                      <td className="p-4">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {u.role || "user"}
                        </span>
                      </td>
                      <td className="p-4">
                        <button 
                          onClick={() => deleteUser(u.email)} 
                          className="text-red-500 hover:text-red-700 font-medium transition underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="p-10 text-center text-gray-400 italic">
                      No users registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}