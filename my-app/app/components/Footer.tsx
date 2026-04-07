// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 px-6 py-4 mt-12 border-t">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Left side */}
        <p className="text-sm">&copy; {new Date().getFullYear()} My Next.js App. All rights reserved.</p>

        {/* Right side */}
        <div className="space-x-4 mt-2 md:mt-0">
          <a href="/privacy" className="hover:text-brand transition">Privacy</a>
          <a href="/terms" className="hover:text-brand transition">Terms</a>
          <a href="/contact" className="hover:text-brand transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}