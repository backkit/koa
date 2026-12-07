module.exports = () => {
  const sessions = new Map();
  return {
    async get(key) {
      const session = sessions.get(key);
      if (!session) return;
      if (session.expires <= Date.now()) {
        sessions.delete(key);
        return;
      }
      return session.value;
    },
    async set(key, value, maxAge) {
      const expires = typeof maxAge === 'number' ? Date.now() + maxAge : Infinity;
      sessions.set(key, {value, expires});
    },
    async destroy(key) {
      sessions.delete(key);
    }
  };
};
