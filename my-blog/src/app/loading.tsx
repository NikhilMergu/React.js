export default function Loading() {
  // We create an array of 6 items to show 6 "placeholder" cards
  const skeletons = Array.from({ length: 6 });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="h-10 w-48 bg-gray-200 animate-pulse rounded mb-8 mx-auto"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skeletons.map((_, i) => (
          <div key={i} className="border border-gray-100 p-6 rounded-2xl bg-white shadow-sm">
            <div className="h-6 w-3/4 bg-gray-200 animate-pulse rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
              <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
              <div className="h-4 w-2/3 bg-gray-100 animate-pulse rounded"></div>
            </div>
            <div className="h-4 w-24 bg-blue-100 animate-pulse rounded mt-6"></div>
          </div>
        ))}
      </div>
    </main>
  );
}