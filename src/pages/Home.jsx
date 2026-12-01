import { Link } from "react-router-dom";
import { patterns } from "../data/patterns.js";
import { useAuth } from "../AuthContext.jsx";
import { useProgress } from "../useProgress.js";

export default function Home() {
  const { user } = useAuth();
  const { done } = useProgress(user ? user.uid : null);

  const total = patterns.reduce((sum, p) => sum + p.problems.length, 0);
  const solvedAll = patterns.reduce(
    (sum, p) => sum + p.problems.filter((_, i) => done[`${p.id}-${i}`]).length,
    0
  );

  return (
    <>
      <h1>The 16 DSA Patterns</h1>
      {user ? (
        <p><b>{solvedAll} of {total}</b> problems solved</p>
      ) : (
        <p><Link to="/signup"><u>Sign up</u></Link> or <Link to="/login"><u>log in</u></Link> to track your progress.</p>
      )}
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
        {patterns.map((p) => {
          const solved = p.problems.filter((_, i) => done[`${p.id}-${i}`]).length;
          const complete = user && solved === p.problems.length;
          return (
            <Link
              key={p.id}
              to={`/pattern/${p.id}`}
              style={{ border: complete ? "2px solid #0b7a6e" : "1px solid #ddd", padding: 16, borderRadius: 8 }}
            >
              <h3>{p.name}</h3>
              <small>
                {p.level} &middot; {user ? `${solved} of ${p.problems.length} solved` : `${p.problems.length} problems`}
              </small>
            </Link>
          );
        })}
      </div>
    </>
  );
}
