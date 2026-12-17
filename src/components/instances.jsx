import { toReservation } from "../utils/converters";
import { useEffect, useState } from "react";
import { apiGet } from "../api/api";
import { createReservation } from "../api/api";

export default function Search({ instances }) {
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reservations, setReservations] = useState(null);
  const [count, setCount] = useState(0); //just to trigger useEffect


  useEffect(() => {
      async function loadInstances() {
        try {
          const reservationsData = await apiGet("/reservations");
          setReservations(reservationsData.map(toReservation));
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false); // runs whether it worked or failed
        }
      }
      console.log("Use effect triggered")
      loadInstances();
    }, [count]); // [] = run once, when the page first loads
  
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Something went wrong: {error}</p>;

    const handleClick = (id) => {
      createReservation(id);
      setCount(count + 1);
    };

  return (
    <section
      className="home-search home-panel"
    >
      <h2 className="home-search-title">Available Sessions</h2>

      {instances.length === 0 ? (
        <p className="home-empty">
          No sessions available. Send out some friend requests or create a new session!
        </p>
      ) : (
        <ul className="home-instance-list">
          {instances.map((instance) => (
            <li key={instance.id} className="home-instance-card">
              <img src={instance.image} alt={`${instance.image} cover`} className="instance-image"/>
              <h3 className="instance-title">{instance.title}</h3>
              <span className="instance-game"><b>Game: </b> {instance.game}</span>
              <span className="instance-datetime">
                <b>Date: </b>
                <span className="instance-date">{instance.date} </span>
                <span className="instance-starttime"> <b> at </b> {instance.startTime} - </span>
                <span className="instance-endtime">{instance.endTime} </span>
                <span className="instance-timezone">{instance.timezone}</span>
              </span>
              <span className="instance-playercount"><b>Spots available: </b>{instance.playerCount}</span>
              <span className="instance-skilllevel"> <b>Skill:</b> {instance.skillLevel}</span>
              {reservations.includes(instance.id) ? (
                <button
                  type="button"
                  className="home-instance-reserve-button-greyed"
                >
                Reserved
              </button>
              ) : (
                <button
                  type="button"
                  className="home-instance-reserve-button"
                  onClick={() => handleClick(instance.id)}
                >
                Reserve
              </button>
              )}
              
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
