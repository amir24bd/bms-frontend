import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="text-white py-2 mt-4" style={{ backgroundColor: "#442275" }}>
      <div className="container text-center">
        <div className="mb-2">
          <small>
            <Link className="text-white text-decoration-none mx-2">
              About
            </Link>
            <Link className="text-white text-decoration-none mx-2">
              Contact
            </Link>
            <Link className="text-white text-decoration-none mx-2">
              Privacy Policy
            </Link>
          </small>
        </div>
        <div>
          <small className="text-white-50">
            &copy; {new Date().getFullYear()} Blood Management System — All Rights Reserved
          </small>
        </div>
      </div>
    </footer>
  );
}
