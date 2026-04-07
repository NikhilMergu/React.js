"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  

    const handleLogin = (e) => {
  e.preventDefault();

  // 1. Create the admin object manually for testing
  if (email === "admin@gmail.com") {
    const adminUser = {
      name: "Admin",
      email: "admin@gmail.com",
      role: "admin" // This MUST be 'admin'
    };

    // 2. Save to localStorage using the 'user' key (singular)
    localStorage.setItem("user", JSON.stringify(adminUser));

    // 3. Force a hard redirect to bypass the ProtectedRoute cache
    window.location.href = "/admin";
  } else {
    alert("Please use admin@gmail.com to access the admin panel.");
  }
};
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Sign In
        </button>
      </form>
    </div>
  );
}