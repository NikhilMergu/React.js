"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // If no user is found, send to login
        router.push("/login");
      } else if (adminOnly && user.role !== "admin") {
        // If user is not admin but trying to access admin page
        router.push("/dashboard");
      }
    }
  }, [user, loading, router, adminOnly, pathname]);

  // IMPORTANT: Show a loading spinner or text while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-gray-600">Verifying Session...</span>
      </div>
    );
  }

  // Only render children if user exists
  return user ? children : null;
}