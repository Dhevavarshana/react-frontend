import React, { useState } from "react";

function Products() {
  const [hoverCard, setHoverCard] = useState(null);
  const [cart, setCart] = useState([]); // Cart state

  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
    },

    /* HERO */
    hero: {
      minHeight: "30vh",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "20px",
    },

    title: {
      fontSize: "3rem",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: "1.2rem",
      maxWidth: "650px",
      marginTop: "15px",
    },

    /* SECTION */
    section: {
      padding: "60px 20px",
      background: "#fff5f8",
      textAlign: "center",
      maxWidth: "1000px",
      margin: "0 auto",
    },

    sectionTitle: {
      fontSize: "2.3rem",
      marginBottom: "40px",
      color: "#ff4d6d",
    },

    grid: {
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      flexWrap: "wrap",
    },

    card: (index) => ({
      background:
        hoverCard === index
          ? "linear-gradient(135deg, #ff9a9e, #fad0c4)"
          : "#ffffff",
      width: "260px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
      overflow: "hidden",
      transition: "0.3s",
      transform: hoverCard === index ? "translateY(-10px)" : "translateY(0)",
      cursor: "pointer",
    }),

    image: {
      width: "50%",
      height: "190px",
      objectFit: "cover",
      display: "block",
      margin: "0 auto",
    },

    content: {
      padding: "20px",
      textAlign: "left",
    },

    productTitle: {
      fontSize: "1.3rem",
      marginBottom: "8px",
      color: "#ff4d6d",
    },

    price: {
      fontSize: "1.2rem",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "10px",
    },

    description: {
      color: "#555",
      fontSize: "0.95rem",
      marginBottom: "15px",
    },

    button: {
      padding: "10px 18px",
      borderRadius: "25px",
      border: "none",
      background: "#ff758c",
      color: "#ffffff",
      cursor: "pointer",
      fontSize: "0.95rem",
    },

    /* CART */
    cartContainer: {
      marginTop: "50px",
      padding: "20px",
      border: "1px solid #ff4d6d",
      borderRadius: "15px",
      maxWidth: "800px",
      margin: "50px auto 0",
      background: "#ffffff",
    },

    cartItem: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      paddingBottom: "5px",
      borderBottom: "1px solid #eee",
    },

    paymentButton: {
      marginTop: "20px",
      padding: "12px 25px",
      border: "none",
      borderRadius: "25px",
      background: "#ff758c",
      color: "#fff",
      fontSize: "1rem",
      cursor: "pointer",
    },
  };

  const products = [
    {
      name: "Eco-Friendly Yoga Mat",
      price: 1499,
      img: "https://images.lifestyleasia.com/wp-content/uploads/sites/7/2023/06/26181757/Proyog-Jute-Eco-Friendly-Yoga-Mat-560x560.jpg",
      desc: "Non-slip, biodegradable mat for your daily yoga sessions.",
    },
    {
      name: "Minimalist Backpack",
      price: 2199,
      img: "https://tse4.mm.bing.net/th/id/OIP.S8RAUWTiPaL7rFShUzcxzQHaHa?pid=Api&P=0&h=180",
      desc: "Sleek design, lightweight and spacious for daily use.",
    },
    {
      name: "Smart LED Desk Lamp",
      price: 1799,
      img: "https://tse1.mm.bing.net/th/id/OIP.vWyhcinSmQaGKJAaHZvpGQHaHY?pid=Api&P=0&h=180",
      desc: "Adjustable brightness and color temperature for perfect lighting.",
    },
    {
      name: "Reusable Water Bottle",
      price: 899,
      img: "https://tse3.mm.bing.net/th/id/OIP.f4FDdYTi2DYzQOcaVncVuAHaHa?pid=Api&P=0&h=180",
      desc: "BPA-free, durable, and eco-friendly hydration solution.",
    },
    {
      name: "Wireless Charging Pad",
      price: 1299,
      img: "https://tse2.mm.bing.net/th/id/OIP.VoDMEXvfytefiWbx1rO1mAHaEO?pid=Api&P=0&h=180",
      desc: "Fast and efficient charging for your smartphone and gadgets.",
    },
    {
      name: "Compact Air Purifier",
      price: 3499,
      img: "https://tse2.mm.bing.net/th/id/OIP.UA9PsFmxUJ47tPdCuc2fwwHaKc?pid=Api&P=0&h=180",
      desc: "Clean air for your home with a portable and quiet design.",
    },
  ];

  // Add to Cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove from Cart
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Total Price
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // Simple payment simulation
  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(`Payment of ₹${totalPrice.toLocaleString()} successful!`);
    setCart([]); // Clear cart after payment
  };

  return (
    <div style={styles.container}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Our Products</h1>
        <p style={styles.subtitle}>
          Discover unique, high-quality products that enhance your lifestyle.
        </p>
      </section>

      {/* PRODUCTS */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Products</h2>
        <div style={styles.grid}>
          {products.map((product, index) => (
            <div
              key={index}
              style={styles.card(index)}
              onMouseEnter={() => setHoverCard(index)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <img src={product.img} alt={product.name} style={styles.image} />
              <div style={styles.content}>
                <h3 style={styles.productTitle}>{product.name}</h3>
                <div style={styles.price}>₹{product.price.toLocaleString()}</div>
                <p style={styles.description}>{product.desc}</p>
                <button
                  style={styles.button}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section style={styles.cartContainer}>
        <h2 style={{ color: "#ff4d6d", marginBottom: "20px" }}>Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} style={styles.cartItem}>
                <span>{item.name}</span>
                <span>₹{item.price.toLocaleString()}</span>
                <button
                  style={{ ...styles.button, padding: "5px 10px", fontSize: "0.8rem" }}
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))}
            <div style={{ marginTop: "15px", fontWeight: "bold" }}>
              Total: ₹{totalPrice.toLocaleString()}
            </div>
            <button style={styles.paymentButton} onClick={handlePayment}>
              Pay Now
            </button>
          </>
        )}
      </section>
    </div>
  );
}

export default Products;
