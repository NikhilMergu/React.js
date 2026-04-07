import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });

  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Our Products
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>

            <div className="bg-gradient-to-br from-blue-50 to-purple-100 rounded-2xl shadow-md hover:shadow-xl ...">

              
             <div className="bg-gray-900 text-white rounded-2xl shadow-md hover:shadow-xl ...">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain group-hover:scale-105 transition"
                />
              </div>

            
              <h2 className="mt-4 text-sm font-semibold text-gray-700 line-clamp-2">
                {product.title}
              </h2>

              
              <p className="mt-2 text-lg font-bold text-blue-600">
                ${product.price}
              </p>

              
              <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg opacity-0 group-hover:opacity-100 transition">
                View Details
              </button>

            </div>

          </Link>
        ))}
      </div>
    </div>
  );
}