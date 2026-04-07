"use client";
import { useAuth } from "@/context/AuthContext";

export default function Toast() {
  const { toast } = useAuth();

  if (!toast) return null;

  const bgColor = toast.type === "success" ? "bg-green-600" : "bg-red-600";

  return (
    <div className={`fixed bottom-5 right-5 ${bgColor} text-white px-6 py-3 rounded-lg shadow-2xl transition-all animate-bounce z-50`}>
      <p className="font-medium">{toast.message}</p>
    </div>
  );
}