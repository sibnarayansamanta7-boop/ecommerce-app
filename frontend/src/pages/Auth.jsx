import { useEffect, useState } from "react";

import boyImage from "../assets/boy.png";

function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showBubble, setShowBubble] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const bubbleTimer = setTimeout(() => {
      setShowBubble(true);
    }, 1200);

    return () => clearTimeout(bubbleTimer);
  }, []);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const endpoint = isLogin ? "login" : "register";

    const requestBody = isLogin
      ? {
          email: formData.email,
          password: formData.password,
        }
      : {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        };

    try {
      const response = await fetch(
        `http://localhost:8001/api/users/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        setUser(data.user);
      } else {
        setIsLogin(true);

        setFormData({
          name: "",
          email: formData.email,
          password: "",
        });

        setMessage(
          "Registration successful. Please login now."
        );
      }
    } catch (error) {
      console.error(error);
      setMessage(
        "Cannot connect to backend. Check that port 8001 is running."
      );
    } finally {
      setLoading(false);
    }
  }

  function switchMode() {
    setIsLogin(!isLogin);
    setMessage("");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }

  return (
  <main className="login-page">
    <section className="login-wrapper">
      <div className="boy-section">
        <div className="boy-speech">
          <p>Hi 👋</p>
          <strong>My name is Sibu!</strong>
          <span>Please login to continue.</span>
        </div>

        <img
          src={boyImage}
          alt="Sibu shopping assistant"
          className="login-boy"
        />
      </div>

      <div className="modern-login-card">
        <div className="login-brand">🛍️</div>

        <h1>
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="login-description">
          {isLogin
            ? "Login to continue shopping with ShopEasy."
            : "Create an account to start shopping."}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="modern-input-group">
              <label htmlFor="name">Full name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="modern-input-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="modern-input-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            className="modern-login-btn"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login to ShopEasy"
                : "Create Account"}
          </button>
        </form>

        {message && (
          <p className="modern-auth-message">{message}</p>
        )}

        <button
          type="button"
          className="auth-switch-link"
          onClick={switchMode}
        >
          {isLogin
            ? "New user? Create an account"
            : "Already have an account? Login"}
        </button>
      </div>
    </section>
  </main>
);
}

export default Auth;