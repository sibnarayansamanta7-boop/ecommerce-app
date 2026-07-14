import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          "http://localhost:8001/api/products"
        );

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="offer-text">SPECIAL OFFER</p>

          <h1>Welcome to ShopEasy</h1>

          <p>
            Discover amazing products, exciting offers and the best shopping
            experience.
          </p>

          <button className="shop-btn">Shop Now</button>
        </div>
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                id={product._id}
                image={product.image}
                name={product.name}
                price={product.price}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;