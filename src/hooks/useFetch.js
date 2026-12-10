import { useCallback, useEffect, useState } from "react";
import axios from "axios";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const fetchData = useCallback(async () => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(url);
      setData(response.data);
    } catch (err) {
      setError(
        err.message || "Hubo un problema al cargar los datos."
      );
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData, retryCount]);

  const retry = () => {
    setRetryCount((prev) => prev + 1);
  };

  return {
    data,
    loading,
    error,
    retry
  };
}

export default useFetch;