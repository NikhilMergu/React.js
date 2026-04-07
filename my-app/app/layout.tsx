import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">

      
        <nav className="bg-blue-600 shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            
            
            <img src={"logo (2).png"} alt="Logo" className="h-11 w-auto" />
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-blue-600 text-white px-3 py-1 rounded-lg font-bold">
                
              </div>
              <span className="text-xl font-bold text-gray-800">
                FakeApiStore
              </span>
            </Link>

            
            <div className="flex gap-6">
              <Link href="/" className="text-red-600 hover:text-blue-600">
                Home
              </Link>
              <Link href="/products" className="text-red-600 hover:text-blue-600">
                Products
              </Link>
            </div>

          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}