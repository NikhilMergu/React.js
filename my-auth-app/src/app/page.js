import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-extrabold mb-4">Master Your Workflow</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl">
        The ultimate dashboard for managing your tasks, profile, and administrative duties.
      </p>
      <div className="flex gap-4">
        <Link href="/register" className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 shadow-lg">
          Join Now
        </Link>
        <Link href="/login" className="border border-gray-300 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100">
          Sign In
        </Link>
      </div>
    </div>
  );
}