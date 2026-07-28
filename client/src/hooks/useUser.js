import { useState, useEffect } from 'react';
import { api } from '../api/client';

const KEY = 'gdo_user_id';

export function useUser() {
  const [userId, setUserId] = useState(() => {
    const stored = localStorage.getItem(KEY);
    return stored ? parseInt(stored) : null;
  });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    api.getUser(userId)
      .then(setUser)
      .catch(() => {
        localStorage.removeItem(KEY);
        setUserId(null);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  async function createUser(name, animal) {
    const u = await api.createUser(name, animal);
    localStorage.setItem(KEY, String(u.id));
    setUserId(u.id);
    setUser(u);
    return u;
  }

  async function resetProfile() {
    if (userId) {
      try { await api.deleteUser(userId); } catch {}
    }
    localStorage.removeItem(KEY);
    setUserId(null);
    setUser(null);
  }

  function logout() {
    localStorage.removeItem(KEY);
    setUserId(null);
    setUser(null);
  }

  return { userId, user, loading, createUser, resetProfile, logout };
}
