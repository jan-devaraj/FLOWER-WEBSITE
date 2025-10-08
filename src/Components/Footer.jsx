import { Link } from 'react-router-dom';
import '../App.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4">
      <div className="container ">
        <div className="row text-center text-md-start">
          {/* {[1, 2, 3, 4].map((col) => (
            <div className="col-md-3 mb-4" key={col}>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white text-decoration-none">links</Link></li>
                <li><Link to="/about" className="text-white text-decoration-none">About</Link></li>
                <li><Link to="/contact" className="text-white text-decoration-none">Contact</Link></li>
                <li><Link to="/product" className="text-white text-decoration-none">Product</Link></li>
                <li><Link to="/service" className="text-white text-decoration-none">Service</Link></li>
              </ul>
            </div>
          ))} */}
          <div className="d-flex mt-3" style={{gap:"10%"}}>
           <div className="con1">
                <h3>information</h3>
                <p>FAQ's</p>
                <p>contact us</p>
                <p>about</p>
                <p>privacy policy</p>
                <p>terms of use</p>
            </div>
             <div className="con2">
                <h3>Quick Links</h3>
                <p>wishes</p>
                <p>sitemap</p>
                <p>customer reviews</p>
                <p>blogs</p>
                <p>careers</p>
            </div>
            <div className="con4">
                <h3>Occasions</h3>
                <p>birthday</p>
                <p>anniversary</p>
                <p>get-well soon</p>
                <p>thank you</p>
                <p>Housewarming </p>
            </div>
            <div className="con3">
                {/* <h3>YOUR ACCOUNT</h3>
                <p>Login</p>
                <p>Order Status</p>
                <p>Shopping Cart</p> */}
                <h3>connect us</h3>
                <p><i class="fa-solid fa-phone"></i> 9876543210</p>
                <p><i class="fa-solid fa-envelope"></i> flowers@gmail.com</p>
                <div id="icon">
                    <p><i class="fa-brands fa-facebook"></i></p>
                    <p><i class="fa-brands fa-instagram"></i></p>
                    <p><i class="fa-brands fa-x-twitter"></i></p>
                    <p><i class="fa-brands fa-youtube"></i></p>
                </div>
            </div> 
            
            
            
          </div>
        </div>
        <p className="text-center text-white pt-3 pb-3 mb-0">
          &copy; Copyrights - All Rights Reserved - The Flower
        </p>
      </div>
    </footer>
  );
};

export default Footer;
