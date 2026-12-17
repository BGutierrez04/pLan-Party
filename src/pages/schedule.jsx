import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../components/header";
import Sidebar from "../components/sidebar";

import {
  getCurrentUser,
  getGames,
  createSession,
  createReservation,
  updateSessionSpots,
  logoutUser,
} from "../api/api";

import { toUser } from "../utils/converters";

import "../home.css";
import "../schedule.css";

export default function Schedule() {
  const navigate = useNavigate();

  // ==========================
  // Page Data
  // ==========================

  const [user, setUser] = useState(null);
  const [games, setGames] = useState([]);

  // Skill levels from existing database seed

  const skillLevels = ["Filthy Casual", "Mid Elo", "Try Hard"];

  // ==========================
  // Form Data
  // ==========================

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    spots_total: "",
    start_time: "",
    duration_minutes: "",
    skill_level: "",
    game_id: "",
  });

  // ==========================
  // Page Status
  // ==========================

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================
  // Load User and Games
  // ==========================

  useEffect(() => {
    async function loadScheduleData() {
      try {
        const [userData, gamesData] = await Promise.all([
          getCurrentUser(),
          getGames(),
        ]);

        setUser(userData);

        const sortedGames = [...gamesData].sort((a, b) =>
          a.game_name.localeCompare(b.game_name),
        );

        setGames(sortedGames);
      } catch (err) {
        if (err.status === 401) {
          logoutUser();
          navigate("/login", { replace: true });
          return;
        }

        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadScheduleData();
  }, [navigate]);

  // ==========================
  // Handle Form Changes
  // ==========================

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSuccess("");
  }

  // ==========================
  // Create Session
  // ==========================

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter a session name.");
      return;
    }

    setSubmitting(true);

    try {
      const sessionData = {
        name: formData.name.trim(),

        description: formData.description.trim(),

        spots_total: Number(formData.spots_total),

        visibility: "Friends",

        start_time: new Date(formData.start_time).toISOString(),

        duration_minutes: Number(formData.duration_minutes),

        skill_level: formData.skill_level,

        game_id: Number(formData.game_id),
      };

      // Create the session

      const newSession = await createSession(sessionData);

      // Reserve a spot for the host

      try {
        await createReservation(newSession.game_instance_id);
      } catch (err) {
        setError(
          `Session ${newSession.game_instance_id} was created, ` +
            `but the host reservation failed: ${err.message}. ` +
            "Do not submit the session again.",
        );

        return;
      }

      // Update the available spots

      try {
        await updateSessionSpots(
          newSession.game_instance_id,
          newSession.spots_available - 1,
        );
      } catch (err) {
        setError(
          `Session ${newSession.game_instance_id} and the host ` +
            `reservation were created, but available spots could ` +
            `not be updated: ${err.message}`,
        );

        return;
      }

      setSuccess("Your session was successfully created!");

      // Clear the form after successful creation

      setFormData({
        name: "",
        description: "",
        spots_total: "",
        start_time: "",
        duration_minutes: "",
        skill_level: "",
        game_id: "",
      });
    } catch (err) {
      if (err.status === 401) {
        logoutUser();
        navigate("/login", { replace: true });
        return;
      }

      setError(err.message || "Unable to create session.");
    } finally {
      setSubmitting(false);
    }
  }

  // ==========================
  // Loading and Error States
  // ==========================

  if (loading) {
    return <div className="schedule-status">Loading session creator...</div>;
  }

  if (!user) {
    return (
      <div className="schedule-status">
        <p role="alert">{error || "Unable to load your profile."}</p>

        <button
          className="schedule-cancel-button"
          onClick={() => navigate("/home")}
        >
          Return Home
        </button>
      </div>
    );
  }

  // ==========================
  // Page Layout
  // ==========================

  return (
    <div className="home-page schedule-page">
      <Header user={toUser(user)} />

      <Sidebar />

      <main className="schedule-main">
        <section className="schedule-card">
          <div className="schedule-heading">
            <h1>Create a Session</h1>
            <p>Schedule your next gaming session.</p>
          </div>

          <form className="schedule-form" onSubmit={handleSubmit}>
            {/* Session Name */}

            <div className="schedule-field">
              <label htmlFor="name">Session Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Friday Night Raids"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Description */}

            <div className="schedule-field">
              <label htmlFor="description">Description</label>

              <textarea
                id="description"
                name="description"
                placeholder="Describe your gaming session..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
            </div>

            {/* Host and Total Spots */}

            <div className="schedule-row">
              <div className="schedule-field">
                <label htmlFor="host">Host</label>

                <input id="host" type="text" value={user.username} readOnly />

                <small>Automatically assigned to you.</small>
              </div>

              <div className="schedule-field">
                <label htmlFor="spots_total">Total Spots</label>

                <input
                  id="spots_total"
                  name="spots_total"
                  type="number"
                  min="1"
                  step="1"
                  max="2147483647"
                  placeholder="4"
                  value={formData.spots_total}
                  onChange={handleChange}
                  required
                />

                <small>Number of spots available to join.</small>
              </div>
            </div>

            {/* Game Selection */}

            <div className="schedule-field">
              <label htmlFor="game_id">Select Game</label>

              <select
                id="game_id"
                name="game_id"
                value={formData.game_id}
                onChange={handleChange}
                required
              >
                <option value="">Select a game</option>

                {games.map((game) => (
                  <option key={game.game_id} value={game.game_id}>
                    {game.game_name}
                  </option>
                ))}
              </select>

              {games.length === 0 && <small>No games available.</small>}
            </div>

            {/* Start Time and Duration */}

            <div className="schedule-row">
              <div className="schedule-field">
                <label htmlFor="start_time">Start Time</label>

                <input
                  id="start_time"
                  name="start_time"
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="schedule-field">
                <label htmlFor="duration_minutes">Duration (Minutes)</label>

                <input
                  id="duration_minutes"
                  name="duration_minutes"
                  type="number"
                  min="1"
                  step="1"
                  max="2147483647"
                  placeholder="120"
                  value={formData.duration_minutes}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Skill Level */}

            <div className="schedule-field">
              <label htmlFor="skill_level">Skill Level</label>

              <select
                id="skill_level"
                name="skill_level"
                value={formData.skill_level}
                onChange={handleChange}
                required
              >
                <option value="">Select a skill level</option>

                {skillLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Messages */}

            {error && (
              <p className="schedule-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="schedule-success" role="status">
                {success}
              </p>
            )}

            {/* Form Buttons */}

            <div className="schedule-actions">
              <button
                type="button"
                className="schedule-cancel-button"
                onClick={() => navigate("/home")}
                disabled={submitting}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="schedule-create-button"
                disabled={submitting || games.length === 0}
              >
                {submitting ? "Creating Session..." : "Create Session"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
