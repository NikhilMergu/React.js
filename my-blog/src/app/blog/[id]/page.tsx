import { getPost } from '@/lib/getposts';
// Add this above your component function
export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  return {
    title: `${post.title} | My Blog`,
    description: post.body.substring(0, 160),
  };
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  return (
    <article className="max-w-3xl mx-auto p-6 mt-10">
      <h1 className="text-5xl font-bold capitalize mb-6 leading-tight">{post.title}</h1>
      <div className="prose prose-lg text-gray-700">
        <p>{post.body}</p>
        {/* Placeholder text to simulate a long post */}
        <p className="mt-4">
          Next.js makes this incredibly fast by fetching this content on the server side, 
          ensuring that search engines can see all your content immediately.
        </p>
      </div>
    </article>
  );
}