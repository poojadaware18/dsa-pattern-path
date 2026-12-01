import { Link } from "react-router-dom";
import { patterns } from "../data/patterns.js";

export default function Home() {
  return (
    <>
      <h1>The 16 DSA Patterns</h1>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
        {patterns.map((p) => (
          <Link key={p.id} to={`/pattern/${p.id}`} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
            <h3>{p.name}</h3>
            <small>{p.level} &middot; {p.problems.length} problems</small>
          </Link>
        ))}
      </div>
    </>
  );
}
