import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

import {
  getToken,
  logoutUser,
  getCurrentUser,
  updateProfilePicture,
  getGames,
  getOwnedGames,
  addOwnedGame,
  removeOwnedGame,
  getUsers,
  getFriends,
  removeFriend,
  getIncomingRequests,
  getSentRequests,
  sendFriendRequest,
  respondToFriendRequest,
  cancelFriendRequest,
} from "../api/api";

import "../profile.css";

export default function Profile() {
  const navigate = useNavigate();

  // Profile data

  const [data, setData] = useState(null);

  // Forms

  const [selectedGame, setSelectedGame] = useState("");
  const [search, setSearch] = useState("");
  const [profilePictureUrl, setProfilePictureUrl] = useState("");

  // Page status

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================
  // Authentication
  // ==========================

  function handleLogout() {
    logoutUser();

    navigate("/login", {
      replace: true,
    });
  }

  function showError(error) {
    if (error.status === 401) {
      handleLogout();
      return;
    }

    setError(error.message || "Something went wrong");
  }

  // ==========================
  // Retrieve profile information
  // ==========================

  async function fetchProfile() {
    const [user, games, ownedGames, users, friends, incoming, sent] =
      await Promise.all([
        getCurrentUser(),
        getGames(),
        getOwnedGames(),
        getUsers(),
        getFriends(),
        getIncomingRequests(),
        getSentRequests(),
      ]);

    // Identify the other person in each relationship

    function toPerson(row) {
      const id = row.user_id === user.user_id ? row.friend_id : row.user_id;

      const account = users.find((person) => person.user_id === id);

      return {
        id,
        username: row.username || account?.username || "Unavailable account",
        accepted: row.accepted,
      };
    }

    setProfilePictureUrl(user.profile_pic_url || "");

    setData({
      user,

      games: [...games].sort((a, b) => a.game_name.localeCompare(b.game_name)),

      ownedGames,

      users,

      friends: friends.map(toPerson),

      incoming: incoming.map(toPerson),

      sent: sent.map(toPerson),
    });
  }

  async function loadProfile() {
    setLoading(true);
    setError("");

    try {
      if (!getToken()) {
        handleLogout();
        return;
      }

      await fetchProfile();
    } catch (error) {
      showError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ==========================
  // Update backend and refresh
  // ==========================

  async function updateProfile(action, message) {
    if (busy) return;

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await action();

      setSuccess(message);

      try {
        await fetchProfile();
      } catch (error) {
        if (error.status === 401) {
          handleLogout();
        } else {
          setData(null);

          setError(
            "Change saved, but the profile could not refresh. Select Retry.",
          );
        }
      }
    } catch (error) {
      showError(error);
    } finally {
      setBusy(false);
    }
  }

  // ==========================
  // Loading screen
  // ==========================

  if (loading) {
    return (
      <main className="profile-container">
        <p role="status">Loading profile...</p>
      </main>
    );
  }

  // ==========================
  // Error screen
  // ==========================

  if (!data) {
    return (
      <main className="profile-container">
        <h1>My Profile</h1>

        {error && (
          <p className="profile-error" role="alert">
            {error}
          </p>
        )}

        <button type="button" className="profile-button" onClick={loadProfile}>
          Retry
        </button>

        <button
          type="button"
          className="profile-secondary-button"
          onClick={handleLogout}
        >
          Log out
        </button>
      </main>
    );
  }

  const { user, games, ownedGames, users, friends, incoming, sent } = data;

  // ==========================
  // Available games
  // ==========================

  const availableGames = games.filter(
    (game) => !ownedGames.some((owned) => owned.game_id === game.game_id),
  );

  // ==========================
  // Friend search
  // ==========================

  const matches = search.trim()
    ? users
        .filter(
          (person) =>
            person.user_id !== user.user_id &&
            person.username.toLowerCase().includes(search.trim().toLowerCase()),
        )
        .sort((a, b) => a.username.localeCompare(b.username))
    : [];

  // Determine existing friendship status

  function relationshipStatus(id) {
    if (friends.some((friend) => friend.id === id)) {
      return "Already friends";
    }

    if (incoming.some((request) => request.id === id)) {
      return "Incoming request";
    }

    const request = sent.find((request) => request.id === id);

    if (request) {
      return request.accepted === false ? "Request declined" : "Request sent";
    }

    return "";
  }

  // ==========================
  // Add game
  // ==========================

  function handleAddGame(event) {
    event.preventDefault();

    const game = availableGames.find(
      (game) => game.game_id === Number(selectedGame),
    );

    if (!game) return;

    updateProfile(async () => {
      await addOwnedGame(game.game_id);

      setSelectedGame("");
    }, `${game.game_name} added to your games.`);
  }

  //===========================
  // Update profile Picture
  //===========================

  function handleProfilePicture(event) {
    event.preventDefault();

    const imageUrl = profilePictureUrl.trim();

    if (imageUrl) {
      try {
        const url = new URL(imageUrl);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error();
        }
      } catch {
        setError("Please enter a valid image URL.");
        return;
      }
    }

    updateProfile(
      () => updateProfilePicture(imageUrl || null),
      imageUrl
        ? "Profile picture updated successfully."
        : "Profile picture removed.",
    );
  }

  // ==========================
  // Profile layout
  // ==========================

  return (
    <main className="profile-container">
      {/* Navigation Bar */}
      <nav className="profile-navbar">
        <NavLink to="/home" className="profile-nav-link">
          Home
        </NavLink>

        <NavLink to="/profile" className="profile-nav-link">
          Profile
        </NavLink>
      </nav>
      {/* Profile Header */}

      <header className="profile-header">
        <div className="profile-avatar" aria-hidden="true">
          <span>{user.username.charAt(0).toUpperCase()}</span>

          {user.profile_pic_url && (
            <img
              key={user.profile_pic_url}
              src={user.profile_pic_url}
              alt=""
              className="profile-avatar-image"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
          )}
        </div>

        <div className="profile-info">
          <h1>{user.username}</h1>

          {user.bio && <p>{user.bio}</p>}

          <form
            className="profile-picture-form"
            onSubmit={handleProfilePicture}
          >
            <label htmlFor="profile-picture-url" className="profile-label">
              Profile Picture URL
            </label>

            <div className="profile-form-row">
              <input
                type="url"
                id="profile-picture-url"
                placeholder="Enter an image URL"
                value={profilePictureUrl}
                onChange={(event) => setProfilePictureUrl(event.target.value)}
                disabled={busy}
              />

              <button type="submit" className="profile-button" disabled={busy}>
                Save
              </button>
            </div>
          </form>
        </div>

        <button
          type="button"
          className="profile-secondary-button profile-logout"
          onClick={handleLogout}
          disabled={busy}
        >
          Log out
        </button>
      </header>

      {/* Status Messages */}

      {error && (
        <p className="profile-error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className="profile-success" role="status">
          {success}
        </p>
      )}

      {/* Owned Games */}

      <section className="profile-section">
        <h2>
          My Games
          <span className="profile-count">{ownedGames.length}</span>
        </h2>

        {ownedGames.length === 0 ? (
          <p className="profile-empty">You haven't added any games yet.</p>
        ) : (
          <div className="games-list">
            {ownedGames.map((game) => (
              <div className="game-card" key={game.game_id}>
                {game.image_url && (
                  <img
                    src={game.image_url}
                    alt={`${game.game_name} cover`}
                    className="game-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                  />
                )}
                <span>{game.game_name}</span>

                <button
                  type="button"
                  className="profile-secondary-button"
                  disabled={busy}
                  aria-label={`Remove ${game.game_name}`}
                  onClick={() =>
                    updateProfile(
                      () => removeOwnedGame(game.game_id),
                      `${game.game_name} removed from your games.`,
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Game Dropdown */}

        <form onSubmit={handleAddGame}>
          <label className="profile-label" htmlFor="game-select">
            Add a game
          </label>

          <div className="profile-form-row">
            <select
              id="game-select"
              value={selectedGame}
              disabled={busy || !availableGames.length}
              onChange={(event) => setSelectedGame(event.target.value)}
            >
              <option value="">
                {availableGames.length
                  ? "Select a game"
                  : "No more games available"}
              </option>

              {availableGames.map((game) => (
                <option value={game.game_id} key={game.game_id}>
                  {game.game_name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="profile-button"
              disabled={
                busy ||
                !availableGames.some(
                  (game) => game.game_id === Number(selectedGame),
                )
              }
            >
              Add Game
            </button>
          </div>
        </form>
      </section>

      {/* Friends List */}

      <section className="profile-section">
        <h2>
          Friends
          <span className="profile-count">{friends.length}</span>
        </h2>

        {friends.length === 0 ? (
          <p className="profile-empty">You don't have any friends added yet.</p>
        ) : (
          <div className="friends-list">
            {friends.map((friend) => (
              <div className="friend-card" key={friend.id}>
                <span className="friend-initial" aria-hidden="true">
                  {friend.username.charAt(0).toUpperCase()}
                </span>

                <span>{friend.username}</span>

                <button
                  type="button"
                  className="unfriend-button"
                  disabled={busy}
                  onClick={() => {
                    const confirmed = window.confirm(
                      `Are you sure you want to unfriend ${friend.username}?`,
                    );

                    if (confirmed) {
                      updateProfile(
                        () => removeFriend(friend.id),
                        `${friend.username} removed from your friends list.`,
                      );
                    }
                  }}
                >
                  Unfriend
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Friend */}

        <div className="profile-add-friend">
          <h3>Add Friend</h3>

          <label className="profile-label" htmlFor="friend-search">
            Search by username
          </label>

          <input
            id="friend-search"
            type="search"
            placeholder="Enter a username"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search.trim() && (
            <div className="profile-search-results">
              {matches.length === 0 && (
                <p className="profile-empty">No matching accounts.</p>
              )}

              {matches.map((person) => {
                const status = relationshipStatus(person.user_id);

                return (
                  <div className="friend-request" key={person.user_id}>
                    <div className="profile-person">
                      <span className="friend-initial" aria-hidden="true">
                        {person.username.charAt(0).toUpperCase()}
                      </span>

                      <strong>{person.username}</strong>
                    </div>

                    {status ? (
                      <span className="profile-status">{status}</span>
                    ) : (
                      <button
                        type="button"
                        className="profile-button"
                        disabled={busy}
                        onClick={() =>
                          updateProfile(
                            () => sendFriendRequest(person.user_id),
                            `Friend request sent to ${person.username}.`,
                          )
                        }
                      >
                        Add Friend
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Incoming Friend Requests */}

      <section className="profile-section">
        <h2>
          Friend Requests
          <span className="profile-count">{incoming.length}</span>
        </h2>

        <h3>Received</h3>

        {incoming.length === 0 && (
          <p className="profile-empty">No incoming requests.</p>
        )}

        {incoming.map((request) => (
          <div className="friend-request" key={request.id}>
            <span>{request.username}</span>

            <div className="request-buttons">
              <button
                type="button"
                className="accept-button"
                disabled={busy}
                onClick={() =>
                  updateProfile(
                    () => respondToFriendRequest(request.id, true),
                    `You and ${request.username} are now friends.`,
                  )
                }
              >
                Accept
              </button>

              <button
                type="button"
                className="deny-button"
                disabled={busy}
                onClick={() =>
                  updateProfile(
                    () => respondToFriendRequest(request.id, false),
                    `Request from ${request.username} declined.`,
                  )
                }
              >
                Decline
              </button>
            </div>
          </div>
        ))}

        {/* Sent Friend Requests */}

        <h3>Sent</h3>

        {sent.length === 0 && (
          <p className="profile-empty">No sent requests.</p>
        )}

        {sent.map((request) => (
          <div className="friend-request" key={request.id}>
            <div>
              <strong>{request.username}</strong>

              <span className="profile-status profile-sent-status">
                {request.accepted === false ? "Declined" : "Pending"}
              </span>
            </div>

            {request.accepted === null && (
              <button
                type="button"
                className="profile-secondary-button"
                disabled={busy}
                onClick={() =>
                  updateProfile(
                    () => cancelFriendRequest(request.id),
                    `Request to ${request.username} canceled.`,
                  )
                }
              >
                Cancel
              </button>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}
