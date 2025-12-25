//authHook.ts
import { useState, useEffect } from 'react';
import axios from 'axios';

export const API = 'https://ignilserver-4605159ac428.herokuapp.com';

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/me`, { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  return { user, setUser, loading };
};

