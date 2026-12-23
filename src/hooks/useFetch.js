import { useEffect, useState } from 'react';

const BASE_URL = 'https://fakestoreapi.com';

export default function useFetch(path) {
  const [state, setState] = useState({ path, data: null, loading: true, error: false });

  useEffect(() => {
    const controller = new AbortController();
    setState({ path, data: null, loading: true, error: false });

    fetch(BASE_URL + path, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.status);
        return response.text();
      })
      .then((text) => setState({ path, data: text ? JSON.parse(text) : null, loading: false, error: false }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ path, data: null, loading: false, error: true });
      });

    return () => controller.abort();
  }, [path]);

  // Ignore results that belong to the previous path.
  return state.path === path ? state : { data: null, loading: true, error: false };
}
