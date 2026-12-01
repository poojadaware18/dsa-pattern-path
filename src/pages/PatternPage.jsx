import { useParams, Link } from "react-router-dom";
import { patterns } from "../data/patterns.js";
import { useAuth } from "../AuthContext.jsx";
import { useProgress } from "../useProgress.js";

export default function PatternPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { done, error, toggle } = useProgress(user ? user.uid : null);
  const pattern = patterns.find((p) => p.id === id);

  if (!pattern) return <p>Pattern not found. <Link to="/">Back</Link></p>;

  return (
    <>
      <Link to="/">&larr; All patterns</Link>
      <h1>{pattern.name}</h1>
      <p>{pattern.idea}</p>

      <h3>Spot it when</h3>
      <ul>{pattern.signals.map((s) => <li key={s}>{s}</li>)}</ul>

      <h3>Cost</h3>
      <p>{pattern.complexity}</p>

      <h3>Practice</h3>
      {!user && <p><Link to="/login"><u>Log in</u></Link> to tick problems and track progress.</p>}
      {error && <p style={{ color: "crimson" }}>Could not save progress ({error}).</p>}
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
        {pattern.problems.map((q, i) => {
          const pid = `${pattern.id}-${i}`;
          return (
            <li key={q.slug} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <input
                type="checkbox"
                id={pid}
                disabled={!user}
                checked={!!done[pid]}
                onChange={(e) => toggle(pid, e.target.checked)}
                style={{ width: 20, height: 20 }}
              />
              <label htmlFor={pid} style={{ flex: 1, minWidth: 200, textDecoration: done[pid] ? "line-through" : "none" }}>
                {q.title}
              </label>
              <small>{q.difficulty}</small>
              <a href={`https://leetcode.com/problems/${q.slug}/`} target="_blank" rel="noreferrer"><u>Open</u></a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
