import { useEffect, useState } from "react";
import { doc, onSnapshot, setDoc, deleteField } from "firebase/firestore";
import { db } from "./firebase.js";
import { todayKey } from "./daily.js";

export function useProgress(uid) {
  const [done, setDone] = useState({});
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) {
      setDone({});
      setReady(true);
      return;
    }
    const ref = doc(db, "users", uid);
    return onSnapshot(
      ref,
      (snap) => {
        setDone(snap.exists() ? snap.data().done || {} : {});
        setReady(true);
      },
      (e) => setError(e.code)
    );
  }, [uid]);

  async function toggle(id, checked) {
    if (!uid) return;
    try {
      await setDoc(
        doc(db, "users", uid),
        { done: { [id]: checked ? todayKey() : deleteField() } },
        { merge: true }
      );
    } catch (e) {
      setError(e.code);
    }
  }

  return { done, ready, error, toggle };
}
