export default function PostLoading() {
  return (
    <main className="max-w-3xl mx-auto p-6 mt-10">
      <div className="h-4 w-24 bg-gray-200 animate-pulse rounded mb-6"></div>
      <div className="h-12 w-full bg-gray-200 animate-pulse rounded mb-6"></div>
      <div className="space-y-4">
        <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
        <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
        <div className="h-4 w-3/4 bg-gray-100 animate-pulse rounded"></div>
      </div>
    </main>
  );
}