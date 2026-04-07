import Header from "../../components/Header";

export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();

  return { props: { product } };
}

// ✅ Default export must be a React component
export default function ProductPage({ product }) {
  if (!product || !product.id) {
    return (
      <div>
        <Header />
        <main style={{ padding: "1rem" }}>
          <h2>Product not found</h2>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main style={{ padding: "1rem" }}>
        <h2>{product.title}</h2>
        <img
          src={product.image}
          alt={product.title}
          style={{ height: "200px" }}
        />
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p>{product.description}</p>
      </main>
    </div>
  );
}