import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
      <div className="text-center mt-5">
        <h1>MERN Authentication</h1>

        {isAuthenticated ? (
          <>
            <h4 className="mt-3">
              Welcome back, {user.name}
            </h4>

            <Link
              className="btn btn-primary mt-3"
              to="/profile"
            >
              View Profile
            </Link>
          </>
        ) : (
          <>
            <p className="mt-3">
              Please login or register to continue.
            </p>

            <Link
              className="btn btn-primary me-2"
              to="/login"
            >
              Login
            </Link>

            <Link
              className="btn btn-success"
              to="/register"
            >
              Register
            </Link>
          </>
        )}
      </div>
  );
}

export default Home;