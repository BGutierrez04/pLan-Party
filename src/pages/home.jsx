import { useEffect, useState } from "react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Calendar from "../components/calendar";
import FriendsList from "../components/friendslist";
import { getWeekDays } from "../utils/dates"; // toDateKey no longer needed here
import { apiGet } from "../api";
import { toFriend, toCalendarEvent } from "../utils/converters";
import "../home.css";

export default function Home() {
  const weekDays = getWeekDays();

  const [friends, setFriends] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Still fake: hook up GET /users/profile next
  const user = {
    id: 1001,
    username: "FlusteredTomcat",
    avatarUrl: null,
  };

  useEffect(() => {
    async function loadHomeData() {
      try {
        // Both requests run at the same time
        const [friendsData, reservationsData] = await Promise.all([
          apiGet("/friends"),
          apiGet("/reservations"),
        ]);

        setFriends(friendsData.map(toFriend));
        setEvents(reservationsData.map(toCalendarEvent));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // runs whether it worked or failed
      }
    }

    loadHomeData();
  }, []); // [] = run once, when the page first loads

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <div className="home-page">
      <Header user={user} />
      <Sidebar />
      <Calendar weekDays={weekDays} events={events} />
      <FriendsList friends={friends} />
    </div>
  );
}
