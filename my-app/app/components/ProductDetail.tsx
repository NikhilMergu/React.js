// components/ProductDetail.tsx
type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
};

export default function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="h-64 w-full object-contain mb-6 border rounded-lg"
      />
      <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
      <p className="text-gray-600 mb-4">${product.price}</p>
      <p className="text-foreground">{product.description}</p>
    </div>
  );
}