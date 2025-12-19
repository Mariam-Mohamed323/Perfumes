import "./Footer.css";
import {
  FaShippingFast,
  FaPiggyBank,
  FaHeadphonesAlt,
  FaWallet,
} from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="container">
          <div className="left-box">
            <div className="box">
              <div className="icon_box">
                <FaPiggyBank />
              </div>
              <div className="detail">
                <h3>Great Saving</h3>
                <p>Lorem ipsum dolor sit amet,</p>
              </div>
            </div>
            <div className="box">
              <div className="icon_box">
                <FaShippingFast />
              </div>
              <div className="detail">
                <h3>free delivery</h3>
                <p>Lorem ipsum dolor sit amet,</p>
              </div>
            </div>
            <div className="box">
              <div className="icon_box">
                <FaHeadphonesAlt />
              </div>
              <div className="detail">
                <h3>24X7 support</h3>
                <p>Lorem ipsum dolor sit amet,</p>
              </div>
            </div>
            <div className="box">
              <div className="icon_box">
                <FaWallet />
              </div>
              <div className="detail">
                <h3>money back</h3>
                <p>Lorem ipsum dolor sit amet,</p>
              </div>
            </div>
          </div>
          <div className="right_box">
            <div className="header">
              <img src="public/image/logo.webp" alt="" />
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur adipisci accusantium veritatis minima porro maiores?</p>
            </div>
            <div className="bottom">
              <div className="box">
                <h3>Your Account</h3>
                <ul>
                  <li>About us</li>
                  <li>Account</li>
                  <li>Payment</li>
                  <li>sales</li>
                </ul>
              </div>
              <div className="box">
                <h3>products</h3>
                <ul>
                  <li>Delivery</li>
                  <li>Track Order</li>
                  <li>New product</li>
                  <li>old product</li>
                </ul>
              </div>
              <div className="box">
                <h3>contact us</h3>
                <ul>
                  <li>4005, Silver Business PointIndia</li>
                  <li>01061111261</li>
                  <li>info@gmail.com</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
