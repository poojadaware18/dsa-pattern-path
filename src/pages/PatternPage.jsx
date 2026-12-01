import { useParams, Link } from "react-router-dom";
import { patterns } from "../data/patterns.js";

export default function PatternPage() {
  const { id } = useParams();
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
      <ul>
        {pattern.problems.map((q) => (
          <li key={q.slug}>
            <a href={`https://leetcode.com/problems/${q.slug}/`} target="_blank" rel="noreferrer">
              {q.title}
            </a>{" "}
            ({q.difficulty})
          </li>
        ))}
      </ul>
    </>
  );
}
