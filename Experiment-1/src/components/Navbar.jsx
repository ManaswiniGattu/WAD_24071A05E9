import { Link } from "react-router-dom";

function Navbar() {
  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-success">

      <div className="container">

        <Link className="navbar-brand" to="/">
          Grocery Store
        </Link>

        <div>

          <ul className="navbar-nav ms-auto d-flex flex-row gap-3">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/login">
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/catalogue">
                Catalogue
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/cart">
                Cart
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/payment">
                Payment
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/tracking">
                Tracking
              </Link>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;