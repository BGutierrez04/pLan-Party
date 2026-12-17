import { createReservation } from "../api/api";

export default function Search({ instances }) {
  return (
    <section
      className="home-search home-panel"
    >
      <h2 className="home-search-title">Available Sessions</h2>

      {instances.length === 0 ? (
        <p className="home-empty">
          No games available. Send out some friend requests or host a game
          yourself!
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
              <button
                    type="button"
                    className="home-instance-reserve-button"
                    onClick={() => createReservation(instance.id)}
                    // aria-label="{`Reserve `}"
                  >
                    Reserve
                  </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
