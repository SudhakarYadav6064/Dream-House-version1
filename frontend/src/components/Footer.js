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
          <a href="https://www.instagram.com/"><img className="img11" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/800px-Instagram_logo_2022.svg.png" alt="Instagram"></img></a>
          <a href="https://www.facebook.com/"><img className="img11" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Facebook_Logo_2023.png/600px-Facebook_Logo_2023.png" alt="Facebook"></img></a>
          <a href="https://www.twitter.com/"><img className="img11" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_of_Twitter.svg/512px-Logo_of_Twitter.svg.png?20220821125553" alt="Twitter"></img></a>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
