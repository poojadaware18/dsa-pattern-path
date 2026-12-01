import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import { useProgress } from "../useProgress.js";
import { dailyPicks, streakFrom } from "../daily.js";

export default function Today() {
  const { user } = useAuth();
  const { done, ready, error, toggle } = useProgress(user.uid);
  const picks = dailyPicks();
  const solved = picks.filter((x) => done[x.id]).length;
  const streak = streakFrom(done);
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  return (
    <>
      <p style={{ margin: 0, color: "#666" }}>{dateLabel}</p>
      <h1 style={{ marginTop: 4 }}>Today's 5</h1>
      <p>Welcome, {user.displayName || user.email}. Platform: LeetCode.</p>
      <p><b>{solved} of 5 done</b> &middot; Streak: <b>{streak} {streak === 1 ? "day" : "days"}</b></p>

      {error && <p style={{ color: "crimson" }}>Could not save progress ({error}). Check your Firestore rules.</p>}
      {!ready && !error && <p>Loading your progress...</p>}

      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
        {picks.map(({ id, pattern, problem }) => (
          <li key={id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="checkbox"
              id={id}
              checked={!!done[id]}
              onChange={(e) => toggle(id, e.target.checked)}
              style={{ width: 20, height: 20 }}
            />
            <label htmlFor={id} style={{ flex: 1, minWidth: 200, textDecoration: done[id] ? "line-through" : "none" }}>
              {problem.title}
            </label>
            <Link to={`/pattern/${pattern.id}`}><small><u>{pattern.name}</u></small></Link>
            <small>{problem.difficulty}</small>
            <a href={`https://leetcode.com/problems/${problem.slug}/`} target="_blank" rel="noreferrer"><u>Open</u></a>
          </li>
        ))}
      </ul>
    </>
  );
}
