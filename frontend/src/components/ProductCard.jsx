function ProductCard({ id, image, name, price, addToCart }) {
  const product = {
    id,
    image,
    name,
    price,
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-info">
        <h3>{name}</h3>

        <p className="price">₹{price}</p>

        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}

export default ProductCard;