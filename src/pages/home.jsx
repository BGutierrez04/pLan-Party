import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Calendar from "../components/calendar";
import FriendsList from "../components/friendslist";
import { getWeekDays } from "../utils/dates"; // toDateKey no longer needed here
import { toUser, toFriend, toCalendarEvent } from "../utils/converters";
import { apiGet, getCurrentUser, getFriends } from "../api/api";
import "../home.css";

export default function Home() {
  const weekDays = getWeekDays();
  const navigate = useNavigate();

  const [friends, setFriends] = useState([]);
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadHomeData() {
      try {
        // Both requests run at the same time
        const [profileData, friendsData, reservationsData] = await Promise.all([
          getCurrentUser(),
          getFriends(),
          apiGet("/reservations"),
        ]);

        setUser(toUser(profileData));
        setFriends(friendsData.map(toFriend));
        setEvents(reservationsData.map(toCalendarEvent));
      } catch (err) {
        if (err.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
        setError(err.message);
      } finally {
        setLoading(false); // runs whether it worked or failed
      }
    }

    loadHomeData();
  }, [navigate]); // [] = run once, when the page first loads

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
