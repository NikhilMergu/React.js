"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
          <p className="text-gray-500 mt-2">Welcome back, <span className="font-semibold text-blue-600">{user?.name}</span></p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
              <h3 className="font-bold text-blue-800">Profile Status</h3>
              <p className="text-sm text-blue-600 mt-1">Active (Role: {user?.role})</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl border border-green-100">
              <h3 className="font-bold text-green-800">Email</h3>
              <p className="text-sm text-green-600 mt-1">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}