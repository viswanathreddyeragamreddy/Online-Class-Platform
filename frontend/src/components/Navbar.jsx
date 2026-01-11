import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to="/courses">Courses</Link>

      {user?.role === "admin" && (
        <Link to="/admin/courses">Admin</Link>
      )}

      {user?.role === "student" && (
        <>
          <Link to="/enrollments">My Enrollments</Link>
          <Link to="/favourites">My Favourites</Link>
        </>
      )}

      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
