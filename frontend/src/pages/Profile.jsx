import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">My Profile</h3>
            </div>

            <div className="card-body">

              <div className="mb-3">
                <strong>Name:</strong>
                <p>{user?.name}</p>
              </div>

              <div className="mb-3">
                <strong>Email:</strong>
                <p>{user?.email}</p>
              </div>

              <div className="mb-3">
                <strong>Role:</strong>
                <p>{user?.role}</p>
              </div>

              <div className="mb-4">
                <strong>Verified:</strong>
                <p>{user?.isVerified ? "Yes" : "No"}</p>
              </div>

              <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      </div>
  );
}

export default Profile;