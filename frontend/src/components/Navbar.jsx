function Navbar({
  cartCount,
  user,
  logoutUser,
  setShowAuth,
}) {
  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={() => setShowAuth(false)}
      >
        ShopEasy
      </div>

      <ul className="nav-links">
        <li onClick={() => setShowAuth(false)}>Home</li>
        <li onClick={() => setShowAuth(false)}>Products</li>
        <li>Categories</li>

        <li className="cart-link" onClick={() => setShowAuth(false)}>
          Cart 🛒
          <span className="cart-count">{cartCount}</span>
        </li>

        {user ? (
          <>
            <li className="user-name">Hello, {user.name}</li>

            <li
              className="login-btn"
              onClick={logoutUser}
            >
              Logout
            </li>
          </>
        ) : (
          <li
            className="login-btn"
            onClick={() => setShowAuth(true)}
          >
            Login
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;