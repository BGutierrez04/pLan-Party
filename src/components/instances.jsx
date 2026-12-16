export default function Search({ instances }) {
  //   const today = new Date();
  //   const monthName = today.toLocaleString("en-US", { month: "short" }); // "Dec"
  //   const year = today.getFullYear(); // 2026
  //   const todayKey = toDateKey(today);

  return (
    <section
      className="home-search home-panel"
      //   aria-label="This week's sessions"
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
              <span>{instance.title}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
