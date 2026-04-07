"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  // Hide Navbar on Login and Register pages if you want a clean look
  const authPages = ["/login", "/register"];
  if (authPages.includes(pathname)) return null;

  return (
    <nav className="bg-black border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-xl font-bold text-blue-600">
          MyApp
        </Link>
        
        {user && (
          <div className="hidden md:flex gap-6 text-sm font-medium text-blue-600">
            {/* Common Links */}
            <Link href="/dashboard" className={pathname === "/dashboard" ? "text-red-600" : "hover:text-red-600"}>
              Dashboard
            </Link>
            <Link href="/profile" className={pathname === "/profile" ? "text-red-600" : "hover:text-red-600"}>
              Profile
            </Link>

            {/* Admin Only Link */}
            {user.role === "admin" && (
              <Link href="/admin" className={pathname === "/admin" ? "text-red-600" : "hover:text-red-600 font-bold"}>
                Admin Panel
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-white leading-none">{user.name}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{user.role}</p>
            </div>
            <button
              onClick={logout}
              className="bg-gray-100 hover:bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              Logout
            </button>
          </>
        ) : (
          <div className="flex gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-blue-600">Login</Link>
            <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}