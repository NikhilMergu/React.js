import { notFound } from "next/navigation";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    return res.json();
  } catch {
    return null;
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>; 
}) {
  const { id } = await params; 

  const product = await getProduct(id);

  if (!product) return notFound();

  return (
    <div className="p-6 max-w-5xl mx-auto">

      <h1 className="text-gray-500 mb-4">Product ID: {id}</h1>

      <div className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-xl shadow">

        <img
          src={product.image}
          className="h-80 object-contain mx-auto"
          alt={product.title}
        />

        <div>
          <h2 className="text-2xl font-bold">{product.title}</h2>

          <p className="text-gray-600 mt-4">
            {product.description}
          </p>

          <p className="text-blue-600 text-2xl font-bold mt-6">
            ${product.price}
          </p>
        </div>

      </div>
    </div>
  );
}