import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav style={{ padding: 16, borderBottom: "1px solid #ddd", display: "flex", gap: 16, alignItems: "center" }}>
      <Link to="/"><b>DSA Pattern Path</b></Link>
      <Link to="/today" style={{ marginLeft: "auto" }}>Today's 5</Link>
      {user ? (
        <button onClick={logout}>Log out</button>
      ) : (
        <>
          <Link to="/login">Log in</Link>
          <Link to="/signup">Sign up</Link>
        </>
      )}
    </nav>
  );
}
