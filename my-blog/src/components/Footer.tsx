export default function Footer() {
  return (
    <footer className="border-t mt-20 py-10 bg-white text-center">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} DevBlog. Built with Next.js and Tailwind.
        </p>
      </div>
    </footer>
  );
}