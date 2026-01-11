import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";

export default function MyFavourites() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/favourites/my").then(res => setData(res.data));
  }, []);

  const remove = async (id) => {
    await api.delete(`/favourites/${id}`);
    setData(data.filter(c => c.course_id !== id));
  };

  return (
    <>
      <h2>My Favourites</h2>
      {data.map(c => (
        <div key={c.course_id}>
          {c.title}
          <button onClick={() => remove(c.course_id)}>Remove</button>
        </div>
      ))}
    </>
  );
}
