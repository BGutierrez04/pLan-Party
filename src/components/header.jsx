import { Link } from "react-router-dom";
import logo from "../assets/planpartylogo.png";
import Avatar from "./avatar";

export default function Header({ user }) {
  return (
    <header className="home-header">
      <Link to="/home">
        <img src={logo} alt="planparty" className="home-logo" />
      </Link>

      <div className="home-header-actions">
        <button
          type="button"
          className="home-icon-button"
          aria-label="Settings"
        >
          ⚙
        </button>

        <Link to="/profile" className="home-profile-link">
          <Avatar
            username={user.username}
            imageUrl={user.avatarUrl}
            size={56}
          />
          <span className="home-profile-name">{user.username}</span>
        </Link>
      </div>
    </header>
  );
}
