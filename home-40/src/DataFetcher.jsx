import { useEffect, useState } from "react";

export default function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const result = await response.json();

        setData(result);
      } catch (err) {
        setError("download error");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p>Завантаження</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Дані із сервера:</h2>
      <p><b>Title:</b> {data.title}</p>
      <p><b>Body:</b> {data.body}</p>
    </div>
  );
}
