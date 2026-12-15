const BASE_URL = "https://plan-party-backend-api.onrender.com";

// Get stored authentication token
export function getToken() {
  return localStorage.getItem("token");
}

// Get all users
export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
}

// Handle backend responses
async function handleResponse(response) {
  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.error ||
        (typeof data === "string" && data) ||
        "Request failed",
    );
  }

  return data;
}

// Register new user
export async function registerUser(username, email, password) {
  const response = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      email,
      password,
    }),
  });

  return await handleResponse(response);
}

// Login existing user
export async function loginUser(username, password) {
  const response = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  const data = await handleResponse(response);

  const token = typeof data === "string" ? data : data?.token;

  if (!token || typeof token !== "string") {
    throw new Error("No authentication token received");
  }

  localStorage.setItem("token", token);

  return token;
}

// Get authenticated user
export async function getCurrentUser() {
  const token = getToken();

  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${BASE_URL}/users/me`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to retrieve user profile");
  }

  return await response.json();
}

// Logout user
export function logoutUser() {
  localStorage.removeItem("token");
}
