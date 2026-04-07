// src/app/layout.js
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Toast from "@/components/Toast"; // Import here

import "./globals.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <Toast /> {/* Add here */}
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}