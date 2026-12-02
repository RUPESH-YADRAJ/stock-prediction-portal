import React from "react";

const Header = () => {
  return (
    <>
      <nav className="navbar container">
        <a className="navbar-brand text-light pt-3 pb-3">
          Stock Prediction Portal
        </a>
        <div>
          <a className="btn btn-outline-info">Login</a>
          &nbsp;
          <a className="btn btn-info">Register</a>
        </div>
      </nav>
    </>
  );
};

export default Header;
