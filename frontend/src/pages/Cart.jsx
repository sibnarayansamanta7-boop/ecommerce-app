function Cart({
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
}) {
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-section">
            <h2>Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <img src={item.image} alt={item.name} />

                                <div className="cart-item-details">
                                    <h3>{item.name}</h3>
                                    <p>₹{item.price}</p>

                                    <div className="quantity-box">
                                        <button onClick={() => decreaseQuantity(item.id)}>
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button onClick={() => increaseQuantity(item.id)}>
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-total">
                        <h3>Total Price: ₹{totalPrice}</h3>

                        <div className="cart-actions">
                            <button className="clear-cart-btn" onClick={clearCart}>
                                Clear Cart
                            </button>

                           
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}

export default Cart;