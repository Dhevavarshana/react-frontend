import React, { useState } from "react";

function Signin() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => { 
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("Please fill in all fields!");
      return;
    }
    // Simulate login
    alert(`Logged in successfully!\nEmail: ${formData.email}`);
    // Reset form
    setFormData({ email: "", password: "" });
  };

  const styles = {
    page: {
      fontFamily: "Segoe UI, sans-serif",
      minHeight: "100vh",
      width: "100%",
      backgroundColor: "#fff5f8",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },

    card: {
      backgroundColor: "#ffffff",
      padding: "35px",
      borderRadius: "18px",
      width: "100%",
      maxWidth: "300px",
      boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
      textAlign: "center",
    },

    title: {
      fontSize: "2rem",
      color: "#ff4d6d",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: "0.95rem",
      color: "#777",
      marginBottom: "25px",
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      fontSize: "0.95rem",
    },

    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "25px",
      border: "none",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      color: "#fff",
      fontSize: "1rem",
      cursor: "pointer",
    },

    footer: {
      marginTop: "18px",
      fontSize: "0.85rem",
      color: "#666",
    },

    link: {
      color: "#ff4d6d",
      fontWeight: "600",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sign In</h2>
        <p style={styles.subtitle}>Access your account and continue shopping</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            style={styles.input}
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            style={styles.input}
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.footer}>
          Don’t have an account? <span style={styles.link}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default Signin;
