import { createReservation } from "../api/api";

export default function Search({ instances }) {
  //   const today = new Date();
  //   const monthName = today.toLocaleString("en-US", { month: "short" }); // "Dec"
  //   const year = today.getFullYear(); // 2026
  //   const todayKey = toDateKey(today);

  return (
    <section
      className="home-search home-panel"
    >
      <h2 className="home-search">Search for Games to Join</h2>

      {instances.length === 0 ? (
        <p className="home-empty">
          No games available. Send out some friend requests or host a game
          yourself!
        </p>
      ) : (
        <ul className="home-friends-list">
          {instances.map((instance) => (
            <li key={instance.id} className="home-instance-card">
              <img src={instance.image} alt={`${instance.image} cover`} className="instance-image"/>
              <span className="instance-title">{instance.title}</span>
              <span className="instance-game">{instance.game}</span>
              <span className="instance-datetime">
                <span className="instance-date">{instance.date}</span>
                <span className="instance-starttime">{instance.startTime}</span>
                <span className="instance-endtime">{instance.endTime}</span>
                <span className="instance-timezone">{instance.timezone}</span>
              </span>
              <span className="instance-playercount">{instance.playerCount}</span>
              <span className="instance-skilllevel">{instance.skillLevel}</span>
              <button
                    type="button"
                    className="instance-reserve"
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
