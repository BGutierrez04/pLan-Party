import { useEffect, useState } from "react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Instances from "../components/Instances"
// import Calendar from "../components/calendar";
import FriendsList from "../components/friendslist";
import { getFriends } from "../api/api";
import { apiGet } from "../api";
import { toFriend } from "../utils/converters";
import { toInstance } from "../utils/converters";

import "../home.css";

export default function Search() {
  const [friends, setFriends] = useState([]);
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Still fake: hook up GET /users/profile next
  const user = {
    id: 1,
    username: "Jeffo",
    avatarUrl: null,
  };

  useEffect(() => {
    async function loadInstances() {
      try {
        const [friendsData, instancesData] = await Promise.all([
            // apiGet("/friends"),
            getFriends(),
            apiGet("/instances"), //maybe update to create functions in api.js for each of these
        ]);

        setFriends(friendsData.map(toFriend));
        setInstances(instancesData.map(toInstance)); 
        

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // runs whether it worked or failed
      }
    }

    loadInstances();
  }, []); // [] = run once, when the page first loads

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <div className="home-page">
      <Header user={user} />
      <Sidebar />
      <Instances instances={instances} /> 
      <FriendsList friends={friends} />
    </div>
  );
}
