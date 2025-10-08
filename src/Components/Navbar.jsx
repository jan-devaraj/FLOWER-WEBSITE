
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-2  ms-3" to="/">Flowers</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 mt-2">
            <li className="nav-item">
              <Link className="nav-link active ms-4 fw-semibold fs-5 " aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link ms-4 fw-semibold fs-5 " to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link ms-4 fw-semibold fs-5 " to="/product">Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link ms-4 fw-semibold fs-5 " to="/feedback">Feedback</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link ms-4 fw-semibold fs-5 " to="/login">Login</Link>
            </li>
            
           
          </ul>

          {/* <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
