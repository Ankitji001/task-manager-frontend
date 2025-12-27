import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { token } = useAuth();

  return (
    <nav className="p-4 bg-gray-900 text-white flex gap-4">
      {token ? (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
