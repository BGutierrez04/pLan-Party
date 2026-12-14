import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Calendar from "../components/calendar";
import FriendsList from "../components/friendslist";
import { getWeekDays, toDateKey } from "../utils/dates";
import "../home.css";

export default function Home() {
  const weekDays = getWeekDays();

  // Temp data, needs to be replaced with Gavins database data
  const user = {
    id: 1001,
    username: "FlusteredTomcat",
    avatarUrl: null,
  };

  const friends = [
    { id: 2001, username: "Buzzkill", avatarUrl: null },
    { id: 2002, username: "gavingreattime", avatarUrl: null },
    { id: 2003, username: "GeorgeBizzle", avatarUrl: null },
  ];

  const events = [
    {
      id: 1,
      title: "Marathon w/ The Boys",
      game: "Marathon",
      date: toDateKey(weekDays[0]),
      startTime: "21:00",
      endTime: "00:00",
      timezone: "MST",
      playerCount: 6,
    },
    {
      id: 2,
      title: "FriendSlop Night",
      game: "RV There Yet?",
      date: toDateKey(weekDays[3]),
      startTime: "19:30",
      endTime: "22:00",
      timezone: "MST",
      playerCount: 4,
    },
  ];

  return (
    <div className="home-page">
      <Header user={user} />
      <Sidebar />
      <Calendar weekDays={weekDays} event={event} />
      <FriendsList friends={friends} />
    </div>
  );
}
