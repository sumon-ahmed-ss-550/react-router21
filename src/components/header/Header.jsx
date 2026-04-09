import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <nav>
        <ul
          style={{
            margin: "0",
            padding: "0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/"
            >
              Home
            </Link>
          </li>

          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/users"
            >
              Users
            </Link>
          </li>

          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/service"
            >
              Service
            </Link>
          </li>

          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/blogs"
            >
              Blogs
            </Link>
          </li>

          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/about"
            >
              About
            </Link>
          </li>

          <li style={{ listStyleType: "none" }}>
            <Link
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "18px",
              }}
              to="/others"
            >
              Others
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
