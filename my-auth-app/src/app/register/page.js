"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirm: "" });
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) return alert("Passwords do not match");
    
    const success = register({ name: formData.name, email: formData.email, password: formData.password });
    if (success) router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input type="text" placeholder="Name" className="w-full p-2 mb-3 border rounded" required 
          onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input type="email" placeholder="Email" className="w-full p-2 mb-3 border rounded" required 
          onChange={(e) => setFormData({...formData, email: e.target.value})} />
        <input type="password" placeholder="Password" className="w-full p-2 mb-3 border rounded" required 
          onChange={(e) => setFormData({...formData, password: e.target.value})} />
        <input type="password" placeholder="Confirm Password" className="w-full p-2 mb-4 border rounded" required 
          onChange={(e) => setFormData({...formData, confirm: e.target.value})} />
        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Sign Up</button>
        <p className="mt-4 text-sm">Already have an account? <Link href="/login" className="text-blue-500">Login</Link></p>
      </form>
    </div>
  );
}