"use client";

import { useEffect, useState } from "react";
import { getAllPosts } from "@/lib/getposts";
import Link from "next/link";
import SearchInput from "@/components/SearchInput";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch posts on mount
  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getAllPosts();
        setPosts(data);
        setFilteredPosts(data);
      } catch (error) {
        console.error("Failed to load posts", error);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  // Filter function
  const handleSearch = (query: string) => {
    const filtered = posts.filter((post: any) =>
      post.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredPosts(filtered);
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <main className="max-w-6xl mx-auto p-6 lg:p-12">
      <header className="py-10 text-center">
        <h1 className="text-5xl font-black text-gray-900 mb-4">The Dev Blog</h1>
        <p className="text-gray-500 mb-8">Search through our latest technical articles.</p>
        
        {/* Search Bar Component */}
        <SearchInput onSearch={handleSearch} />
      </header>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post: any) => {
            const readTime = Math.max(1, Math.ceil(post.body.split(" ").length / 5));
            return (
              <article key={post.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-all">
                <div>
                  <div className="flex justify-between mb-4 text-xs font-bold text-blue-500 uppercase">
                    <span>Article</span>
                    <span className="text-gray-400">{readTime} min read</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 capitalize leading-tight">{post.title}</h2>
                  <p className="text-gray-600 line-clamp-3 mb-6 text-sm">{post.body}</p>
                </div>
                <Link href={`/blog/${post.id}`} className="text-blue-600 font-bold text-sm uppercase">
                  Read More →
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500">No articles found matching your search.</p>
        </div>
      )}
    </main>
  );
}