import { useContext } from "react"; 
import { AuthContext } from "../context/Authcontext";

function Profile() {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <p style={{ textAlign: "center" }}>Loading profile...</p>;
  }

  return (
    <div className="profile-container">
      <h2>Profile</h2>

      <div className="profile-card">
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}
export default Profile;
