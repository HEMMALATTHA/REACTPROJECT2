import { useState, useEffect } from "react";

export function useFetch(url, interval = null) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let timer;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        const json = await res.json();
        if (isMounted) {
          setData(json);
          setError(null);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchData();

    if (interval) {
      timer = setInterval(fetchData, interval);
    }

    return () => {
      isMounted = false;
      if (timer) clearInterval(timer);
    };
  }, [url, interval]);

  return { data, loading, error };
}
