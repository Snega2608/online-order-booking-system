import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Order Booking System</h2>

      <div>
        <Link to="/">Home</Link>

        <Link to="/orders">
          Orders
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;