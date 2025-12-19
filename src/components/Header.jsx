import React from 'react'
import { Link } from 'react-router-dom'
import reactLogo from '../assets/react.svg'

function Header() {
  return (
    <header
      style={{display: "flex",alignItems: "center",padding: "10px 20px",backgroundColor: "black",justifyContent: "space-between"
      }}
    >
      <img src={reactLogo} alt="logo" height={40} />

      <nav style={{ display: "flex", gap: "15px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/signin">Signin</Link>
      </nav>
    </header>
  )
}

export default Header
