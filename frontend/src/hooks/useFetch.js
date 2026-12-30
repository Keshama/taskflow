import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useFetch(path) {
  const [state, setState] = useState({ path: null, data: null, error: '' });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!path) return;
    let ignore = false; 
    api(path)
      .then((data) => !ignore && setState({ path, data, error: '' }))
      .catch((err) => !ignore && setState({ path, data: null, error: err.message }));

    return () => {
      ignore = true;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return {
    data: state.data,
    error: state.error,
    loading: Boolean(path) && state.path !== path,
    reload,
  };
}