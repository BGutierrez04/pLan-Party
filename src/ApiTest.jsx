import { useState, useEffect } from "react";
import { getUsers } from "./api/api";

export default function ApiTest() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await getUsers();
        setUsers(data);
        console.log("Backend response:", data);
      } catch (error) {
        setError(error.message);
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Backend Connection Test</h1>

      {loading && <p>Connecting to backend...</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && <p>Successfully connected to backend!</p>}
    </div>
  );
}
