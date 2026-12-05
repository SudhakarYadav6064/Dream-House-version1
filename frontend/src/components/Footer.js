import React from 'react';
import './FooterStyle.css';

function Footer() {
  const styles = {
    color: 'white',
    minHeight: '15vh',
    width: '100%',
    backgroundColor: '#000000',
    padding: '20px',
    boxSizing: 'border-box',
  };

  const columnStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap : "4%",
  };

  return (
    <div>
      <footer style={styles}>
        <div style={columnStyles}>
          <h5 className="head5">Contact Us: hello@dreamhouse.demo </h5>
          <p className="para1 mb-0">Admin: Sudhakar Yadav</p>
          <a className="para1" href="tel:+916281606400" style={{ color: 'white' }}>6281606400</a>
        </div>
        <div style={columnStyles}>
          <p className="para11 mb-0">Founded in 2026</p>
          <p className="para11">Copyrights @ Dream House 2026 All rights reserved</p>
        </div>
        <div style={{ ...columnStyles, flexDirection: 'row' }}>
          <p className="follow" style={{ marginRight: '10px' }}>Follow Us On :</p>
          <a href="https://www.instagram.com/" style={{ color: 'white' }}>Instagram</a>
          <a href="https://www.facebook.com/" style={{ color: 'white' }}>Facebook</a>
          <a href="https://www.twitter.com/" style={{ color: 'white' }}>Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
