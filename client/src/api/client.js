const BASE = '/api';

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro na requisição');
  return data;
}

export const api = {
  createUser: (name, animal) => req('POST', '/users', { name, animal }),
  getUser: (id) => req('GET', `/users/${id}`),
  deleteUser: (id) => req('DELETE', `/users/${id}`),

  getStreak: (userId) => req('GET', `/streak/${userId}`),
  recordActivity: (userId) => req('POST', `/streak/${userId}/activity`),

  getProgress: (userId) => req('GET', `/progress/${userId}`),
  markComplete: (userId, section, sectionId, videoId) =>
    req('POST', '/progress', { userId, section, sectionId, videoId }),

  getReflection: (userId, section, sectionId, videoId) =>
    req('GET', `/reflections?userId=${userId}&section=${section}&sectionId=${encodeURIComponent(sectionId)}&videoId=${encodeURIComponent(videoId)}`),
  saveReflection: (userId, section, sectionId, videoId, shouldDo, shouldNot) =>
    req('POST', '/reflections', { userId, section, sectionId, videoId, shouldDo, shouldNot }),
};
