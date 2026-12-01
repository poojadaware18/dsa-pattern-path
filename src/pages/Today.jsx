import { useAuth } from "../AuthContext.jsx";

export default function Today() {
  const { user } = useAuth();
  return (
    <>
      <h1>Today's 5</h1>
      <p>Welcome, {user.displayName || user.email}. Your daily problems will appear here.</p>
    </>
  );
}
