import React, { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [hover, setHover] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert(`Signup Successful!\nName: ${formData.name}\nEmail: ${formData.email}`);
    // Reset form
    setFormData({ name: "", email: "", password: "" });
  };

  const styles = {
    container: {
      fontFamily: "Segoe UI, sans-serif",
    },

    hero: {
      minHeight: "30vh",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      backgroundSize: "150% 150%",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "20px 20px",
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

    formSection: {
      padding: "60px 20px",
      background: "#fff5f8",
      display: "flex",
      justifyContent: "center",
    },

    formContainer: {
      background: "#ffffff",
      padding: "40px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
      width: "100%",
      maxWidth: "400px",
    },

    input: {
      width: "100%",
      padding: "12px 15px",
      margin: "10px 0",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "1rem",
    },

    button: {
      width: "100%",
      padding: "12px",
      marginTop: "15px",
      borderRadius: "8px",
      border: "none",
      background: "#ff4d6d",
      color: "#ffffff",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "0.3s",
    },

    buttonHover: {
      background: "#ff758c",
    },
  };

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Join Our Store</h1>
        <p style={styles.subtitle}>
          Create an account to enjoy premium products, secure payments, and fast delivery.
        </p>
      </section>

      {/* SIGNUP FORM SECTION */}
      <section style={styles.formSection}>
        <div style={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <button
              type="submit"
              style={hover ? { ...styles.button, ...styles.buttonHover } : styles.button}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Signup;
