"use client"; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b bg-white/80 backdrop-blur-md p-4 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter">
          DEV.BLOG
        </Link>
        <div className="flex gap-6">
          <Link 
            href="/" 
            className={`text-sm font-medium transition-colors ${
              pathname === '/' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
            }`}
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className={`text-sm font-medium transition-colors ${
              pathname === '/about' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
            }`}
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}