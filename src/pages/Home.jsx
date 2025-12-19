import React, { useState } from "react";

function EcommerceHome() {
  const [hoverCard, setHoverCard] = useState(null);

  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
      background: "#fff5f8",
    },

    /* HERO SECTION */
    hero: {
      minHeight: "50vh",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      backgroundSize: "150% 150%",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "40px 20px",
    },

    heroTitle: {
      fontSize: "3rem",
      marginBottom: "15px",
    },

    heroSubtitle: {
      fontSize: "1.2rem",
      maxWidth: "700px",
      marginBottom: "25px",
    },

    ctaButton: {
      padding: "12px 30px",
      borderRadius: "30px",
      border: "none",
      background: "#ff4d6d",
      color: "#fff",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "0.3s",
    },

    /* FEATURES SECTION */
    features: {
      padding: "60px 20px",
      display: "flex",
      justifyContent: "center",
      gap: "25px",
      flexWrap: "wrap",
    },

    featureCard: (index) => ({
      background:
        hoverCard === index
          ? "linear-gradient(135deg, #ff9a9e, #fad0c4)"
          : "#ffffff",
      padding: "30px 20px",
      width: "220px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
      textAlign: "center",
      cursor: "pointer",
      transition: "0.3s",
      transform: hoverCard === index ? "translateY(-10px)" : "translateY(0)",
    }),

    featureTitle: {
      fontSize: "1.2rem",
      marginBottom: "10px",
      color: "#ff4d6d",
    },

    featureText: {
      fontSize: "0.95rem",
      color: "#555",
      lineHeight: "1.6",
    },
  };

  const features = [
    {
      title: "Fast Delivery",
      text: "Get your orders delivered quickly and reliably anywhere.",
    },
    {
      title: "Secure Payment",
      text: "Multiple secure payment options to keep your data safe.",
    },
    {
      title: "Quality Products",
      text: "We carefully select products for top quality and value.",
    },
    {
      title: "24/7 Support",
      text: "Our support team is always ready to help you with any issue.",
    },
  ];

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Shop the Best Products Online</h1>
        <p style={styles.heroSubtitle}>
          Discover top-quality products with fast delivery and secure payments.
        </p>
        <button style={styles.ctaButton}>Shop Now</button>
      </section>

      {/* FEATURES SECTION */}
      <section style={styles.features}>
        {features.map((feature, index) => (
          <div
            key={index}
            style={styles.featureCard(index)}
            onMouseEnter={() => setHoverCard(index)}
            onMouseLeave={() => setHoverCard(null)}
          >
            <h3 style={styles.featureTitle}>{feature.title}</h3>
            <p style={styles.featureText}>{feature.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default EcommerceHome;
