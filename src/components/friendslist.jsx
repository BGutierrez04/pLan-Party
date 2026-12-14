import Avatar from "./avatar";

export default function FriendsList({ friends }) {
  return (
    <aside className="home-friends home-panel">
      <h2 className="home-friends-title">Friends</h2>

      {friends.length === 0 ? (
        <p className="home-empty">
          No friends yet. Use search to find players!
        </p>
      ) : (
        <ul className="home-friends-list">
          {friends.map((friend) => (
            <li key={friend.id} className="home-friend-card">
              <Avatar
                username={friend.username}
                imageUrl={friend.avatarUrl}
                size={48}
              />
              <span className="home-friend-name">{friend.username}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
