const BASE_URL = (
  import.meta.env.VITE_API_URL || "https://plan-party-backend-api.onrender.com"
).replace(/\/+$/, "");

// Authentication token

export function getToken() {
  return localStorage.getItem("token");
}

// Logout

export function logoutUser() {
  localStorage.removeItem("token");
}

// Handle API requests

async function request(path, method = "GET", body, authenticated = true) {
  const headers = {};

  if (authenticated) {
    const token = getToken();

    if (!token) {
      const error = new Error("Please log in first");

      error.status = 401;

      throw error;
    }

    headers.Authorization = `Bearer ${token}`;
  }

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });

  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message ||
        data?.error ||
        (typeof data === "string" && data) ||
        "Request failed",
    );

    error.status = response.status;

    throw error;
  }

  return data;
}

export function apiGet(path) {
  return request(path);
}

// ==========================
// Authentication
// ==========================

// Register user

export function registerUser(username, email, password) {
  return request(
    "/users/register",
    "POST",
    {
      username,
      email,
      password,
    },
    false,
  );
}

// Login user

export async function loginUser(username, password) {
  const data = await request(
    "/users/login",
    "POST",
    {
      username,
      password,
    },
    false,
  );

  const token = typeof data === "string" ? data : data?.token;

  if (!token || typeof token !== "string") {
    throw new Error("No authentication token received");
  }

  localStorage.setItem("token", token);

  return token;
}

// ==========================
// Users
// ==========================

// Retrieve current user

export function getCurrentUser() {
  return apiGet("/users/profile");
}

//update profile picture
export function updateProfilePicture(imageURL) {
  return request("/users/profile", "PATCH", {
    profile_pic_url: imageURL,
  });
}

// Retrieve users for friend search

export function getUsers() {
  return apiGet("/users");
}

// ==========================
// Games
// ==========================

// Retrieve all available games

export function getGames() {
  return request("/games", "GET", undefined, false);
}

// Retrieve user's owned games

export function getOwnedGames() {
  return apiGet("/games_owned");
}

// Add game to profile

export function addOwnedGame(gameId) {
  return request("/games_owned", "POST", {
    game_id: gameId,
  });
}

// Remove game from profile

export function removeOwnedGame(gameId) {
  return request("/games_owned", "DELETE", {
    game_id: gameId,
  });
}

// ==========================
// Friends
// ==========================

// Retrieve friends

export function getFriends() {
  return apiGet("/friends");
}

//remove an exisiting friend

export async function removeFriend(friendId) {
  const friend = await request("/friends", "DELETE", {
    friend_id: friendId,
  });

  if (!friend) {
    throw new Error("Friendship no longer exisits");
  }

  return friend;
}

// Retrieve incoming friend requests

export function getIncomingRequests() {
  return apiGet("/friends/requests_recieved");
}

// Retrieve sent friend requests

export function getSentRequests() {
  return apiGet("/friends/requests_sent");
}

// Send friend request

export function sendFriendRequest(friendId) {
  return request("/friends/requests_sent", "POST", {
    friend_id: friendId,
  });
}

// Accept or decline friend request

export function respondToFriendRequest(friendId, accepted) {
  return request("/friends/requests_recieved", "PUT", {
    friend_id: friendId,
    accepted,
  });
}

// Cancel friend request

export function cancelFriendRequest(friendId) {
  return request("/friends/requests_sent", "DELETE", {
    friend_id: friendId,
  });
}

// Game Sessions: Creating a new gaming session

export function createSession(sessionData) {
  return request("/instances", "POST", sessionData);
}

// Create a reservation

export function createReservation(gameInstanceId) {
  return request("/reservations", "POST", {
    game_instance_id: gameInstanceId,
    waitlist_number: 0,
    "game_instance_id, waitlist_number": true,
  });
}

// Update available session spots

export function updateSessionSpots(gameInstanceId, spotsAvailable) {
  return request(`/instances/${gameInstanceId}`, "PATCH", {
    spots_available: spotsAvailable,
  });
}

// ==========================
// Reservations
// ==========================

// Cancel the logged in user's reservation for a game instance
export function cancelReservation(gameInstanceId) {
  return request(`/instances/${gameInstanceId}/reservations`, "DELETE");
}

export function getReservations() {
  return apiGet("/reservations");
}

export function getInstance(instanceId) {
  return apiGet(`/instances/${instanceId}`);
}

export function createReservation(gameInstanceId) {
  return request("/reservations", "POST", {
    game_instance_id: gameInstanceId,
    waitlist_number: 0,
  });
}
