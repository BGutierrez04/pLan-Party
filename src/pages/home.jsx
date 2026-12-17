import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Calendar from "../components/calendar";
import FriendsList from "../components/friendslist";
import { getWeekDays } from "../utils/dates"; // toDateKey no longer needed here
import {
  toUser,
  toFriend,
  toCalendarEvent,
  toInstance,
} from "../utils/converters";
import {
  apiGet,
  getCurrentUser,
  getFriends,
  getReservations,
  getInstance,
} from "../api/api";
import { cancelReservation } from "../api/api";
import "../home.css";

export default function Home() {
  const weekDays = getWeekDays();
  const navigate = useNavigate();

  const [friends, setFriends] = useState([]);
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancelingId, setCancelingId] = useState(null);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [profileData, friendsData, reservationsData] = await Promise.all([
          getCurrentUser(),
          getFriends(),
          getReservations(),
        ]);

        // Each reservation only has the instance's id, so fetch every instance
        const results = await Promise.allSettled(
          reservationsData.map((reservation) =>
            getInstance(reservation.game_instance_id),
          ),
        );

        const instancesData = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => result.value);

        results
          .filter((result) => result.status === "rejected")
          .forEach((result) =>
            console.warn("Skipped instance:", result.reason.message),
          );

        setUser(toUser(profileData));
        setFriends(friendsData.map(toFriend));
        setEvents(instancesData.map(toInstance));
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

  async function handleCancel(event) {
    if (!window.confirm(`Cancel your spot in "${event.title}"?`)) return;

    setCancelingId(event.instanceId);

    try {
      await cancelReservation(event.instanceId);

      setEvents((current) =>
        current.filter((e) => e.instanceId !== event.instanceId),
      );
    } catch (err) {
      if (err.status === 401) {
        navigate("/login", { replace: true });
        return;
      }
      window.alert(`Could not cancel: ${err.message}`);
    } finally {
      setCancelingId(null);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <div className="home-page">
      <Header user={user} />
      <Sidebar />
      <Calendar
        weekDays={weekDays}
        events={events}
        onCancel={handleCancel}
        cancelingId={cancelingId}
      />
      <FriendsList friends={friends} />
    </div>
  );
}
