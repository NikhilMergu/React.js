import Link from "next/link";
import Header from "../components/Header";


export async function getServerSideProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();
  return { props: { products } };
}

export default function Home({ products }) {
  return (
    <div>
      <Header />
      <main className="main">
        <h2>Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/products/${product.id}`}>
                <h3>{product.id}. {product.title}</h3>
              </Link>
              <img src={product.image} alt={product.title} />
              <p><strong>Price:</strong> ${product.price}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}