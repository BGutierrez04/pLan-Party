import { useEffect, useState } from "react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Instances from "../components/instances";
import FriendsList from "../components/friendslist";
import { getFriends, getCurrentUser } from "../api/api";
import { apiGet } from "../api";
import { toFriend, toInstance, toUser, toReservation } from "../utils/converters";

import "../home.css";

export default function Search() {
  const [friends, setFriends] = useState([]);
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState(null);


  useEffect(() => {
    async function loadInstances() {
      try {
        const [friendsData, instancesData, profileData, reservationsData] = await Promise.all([
          // apiGet("/friends"),
          getFriends(),
          apiGet("/instances"), //maybe update to create functions in api.js for each of these
          getCurrentUser(),
          apiGet("/reservations"),
        ]);

        setFriends(friendsData.map(toFriend));
        setInstances(instancesData.map(toInstance));
        setUser(toUser(profileData));
        setReservations(reservationsData.map(toReservation));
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
      <Instances instances={instances} reservations={reservations}/>
      <FriendsList friends={friends} />
    </div>
  );
}
