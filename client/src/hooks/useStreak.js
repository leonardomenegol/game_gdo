import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';

export function useStreak(userId) {
  const [streak, setStreak] = useState(null);
  const [justUpdated, setJustUpdated] = useState(false);

  const fetchStreak = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await api.getStreak(userId);
      setStreak(data);
    } catch {}
  }, [userId]);

  useEffect(() => { fetchStreak(); }, [fetchStreak]);

  async function recordActivity() {
    if (!userId) return;
    try {
      const data = await api.recordActivity(userId);
      setStreak(data);
      if (data.changed) {
        setJustUpdated(true);
        setTimeout(() => setJustUpdated(false), 2000);
      }
      return data;
    } catch {}
  }

  return { streak, justUpdated, recordActivity, refetch: fetchStreak };
}
