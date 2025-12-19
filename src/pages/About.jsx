import React, { useState } from "react";

function About() {
  const [hoverCard, setHoverCard] = useState(null);

  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
    },

    /* HERO */
    hero: {
      minHeight: "30vh",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      backgroundSize: "150% 150%", // reduced background size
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
      backgroundSize: "150% 150%", // reduced background size
      textAlign: "center",
    },

    sectionTitle: {
      fontSize: "2.3rem",
      marginBottom: "30px",
      color: "#ff4d6d",
    },

    cards: {
      display: "flex",
      justifyContent: "center",
      gap: "25px",
      flexWrap: "wrap",
    },

    card: (index) => ({
      background:
        hoverCard === index
          ? "linear-gradient(135deg, #ff9a9e, #fad0c4)"
          : "#ffffff",
      padding: "25px",
      width: "260px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
      transition: "0.3s",
      transform: hoverCard === index ? "translateY(-10px)" : "translateY(0)",
      cursor: "pointer",
    }),

    cardTitle: {
      fontSize: "1.4rem",
      marginBottom: "10px",
      color: "#ff4d6d",
    },

    cardText: {
      color: "#555",
      lineHeight: "1.6",
    },
  };

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.title}>About Our Store</h1>
        <p style={styles.subtitle}>
          We are a modern e-commerce platform providing high-quality products,
          secure payments, and fast delivery to customers everywhere.
        </p>
      </section>

      {/* CONTENT SECTION */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Shop With Us?</h2>

        <div style={styles.cards}>
          {[
            {
              title: "🛍️ Premium Products",
              text: "We carefully select products to ensure top quality and value.",
            },
            {
              title: "🚚 Fast & Reliable Shipping",
              text: "Quick delivery with real-time tracking for every order.",
            },
            {
              title: "🔒 Secure Payments",
              text: "Multiple payment options with complete security and privacy.",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={styles.card(index)}
              onMouseEnter={() => setHoverCard(index)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
