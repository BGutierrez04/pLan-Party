import { toDateKey, formatTime } from "../utils/dates";

export default function WeekCalendar({
  weekDays,
  events,
  onCancel,
  cancelingId,
}) {
  const today = new Date();
  const monthName = today.toLocaleString("en-US", { month: "short" }); // "Dec"
  const year = today.getFullYear(); // 2026
  const todayKey = toDateKey(today);

  return (
    <section
      className="home-calendar home-panel"
      aria-label="This week's sessions"
    >
      <div className="home-calendar-heading">
        <h1 className="home-month">{monthName}</h1>
        <p className="home-year">{year}</p>
      </div>

      <div className="home-week">
        {weekDays.map((day) => {
          const dayKey = toDateKey(day);
          const dayName = day.toLocaleString("en-US", { weekday: "short" }); // "Mon"

          // Only this day's events, earliest first
          const dayEvents = events
            .filter((event) => event.date === dayKey)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));

          const dayClass =
            dayKey === todayKey ? "home-day home-day-today" : "home-day";

          return (
            <div key={dayKey} className={dayClass}>
              <h2 className="home-day-name">
                {dayName}{" "}
                <span className="home-day-number">{day.getDate()}</span>
              </h2>

              {dayEvents.map((event) => (
                <article key={event.id} className="home-event-card">
                  <h3>{event.title}</h3>
                  <p>
                    {formatTime(event.startTime)} - {formatTime(event.endTime)}{" "}
                    {event.timezone}
                  </p>
                  <p>{event.playerCount} Players</p>
                  <button
                    type="button"
                    className="home-cancel-button"
                    onClick={() => onCancel(event)}
                    disabled={cancelingId === event.instanceId}
                    aria-label="{`Cancel ${event.title}`}"
                  >
                    {cancelingId === event.instanceId
                      ? "Canceling..."
                      : "Cancel"}
                  </button>
                </article>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
