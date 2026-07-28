import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';

export function useProgress(userId) {
  const [progress, setProgress] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const fetch = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await api.getProgress(userId);
      setProgress(data);
      setLoaded(true);
    } catch { setLoaded(true); }
  }, [userId]);

  useEffect(() => { fetch(); }, [fetch]);

  function isVideoComplete(section, sectionId, videoId) {
    return progress.some(
      p => p.section === section && p.section_id === sectionId && p.video_id === videoId
    );
  }

  function getNucleoCompletedCount(section, sectionId) {
    return progress.filter(p => p.section === section && p.section_id === sectionId).length;
  }

  return { progress, loaded, isVideoComplete, getNucleoCompletedCount, refetch: fetch };
}
