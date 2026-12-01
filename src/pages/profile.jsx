import "../profile.css";

export default function Profile() {
  // Temporary user data until backend is ready
  const user = {
    id: 1001,
    username: "Buzzkill",
    bio: "Just a gamer looking for people to squad up with!",
    games: [
      "Satisfactory",
      "Escape from Tarkov",
      "Battlefield",
      "ARK: Survival Evolved",
    ],
    friends: ["Brandon", "Jasper", "Anthony"],
    friendRequests: ["Logan", "Ryan"],
  };

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <h1>{user.username}</h1>
          <p className="profile-id">User ID: {user.id}</p>
          <p>{user.bio}</p>

          <button type="button" className="profile-button">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Owned Games */}
      <div className="profile-section">
        <h2>My Games</h2>

        <div className="games-list">
          {user.games.map((game) => (
            <div className="game-card" key={game}>
              <span>{game}</span>
            </div>
          ))}
        </div>

        <button type="button" className="profile-button">
          Add Game
        </button>
      </div>

      {/* Friends List */}
      <div className="profile-section">
        <h2>Friends</h2>

        <div className="friends-list">
          {user.friends.map((friend) => (
            <div className="friend-card" key={friend}>
              <span>{friend}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Friend Requests */}
      <div className="profile-section">
        <h2>Friend Requests</h2>

        {user.friendRequests.map((request) => (
          <div className="friend-request" key={request}>
            <span>{request}</span>

            <div className="request-buttons">
              <button type="button" className="accept-button">
                Accept
              </button>

              <button type="button" className="deny-button">
                Deny
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
