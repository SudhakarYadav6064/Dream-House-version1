import React from 'react';
import "./NavStyles.css";
import { Link } from 'react-router-dom';

function NavBar() {
  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
  };

  return (
    <nav className="navbar bg-danger">
      <div style={containerStyle} className="ms-2">
        <h3 className="text-light mb-0">Dream House</h3>
        <h4 className="text-light ms-4 mb-0"><Link to="/" className="nav-link" >Home</Link></h4>
        <h4 className="text-light ms-4 mb-0"><Link to="/buyerlogin" className="nav-link" >Buy</Link></h4>
        <h4 className="text-light ms-4 mb-0"><Link to="/selllogin" className="nav-link">Sell</Link></h4>
        <h4 className="text-light ms-4 mb-0"><Link to="/aboutus" className="nav-link">About</Link></h4>
      </div>
      <button className="btn btn-light me-2" type="button">
        <Link to="/signup" className="nav-link">Signup</Link>
      </button>
    </nav>
  );
}

export default NavBar;
