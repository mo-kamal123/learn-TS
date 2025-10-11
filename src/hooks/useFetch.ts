import { useEffect, useState } from "react";

export const useFetch = <T>(url: string) => {
    const [data, setData] = useState<T>();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
  
    useEffect(() => {
      const getData = async () => {
        try {
          setLoading(true);
          const res = await fetch(url);
          const data = await res.json();
          setData(data);
        } catch (err) {
          setError((err as Error).message);
        } finally {
          setLoading(false);
        }
      };
      getData();
    }, []);
  return {data, loading, error}
}