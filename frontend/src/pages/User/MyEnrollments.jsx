import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";

export default function MyEnrollments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/enrollments/my").then(res => setData(res.data));
  }, []);

  return (
    <>
      <h2>My Enrollments</h2>
      {data.map(c => <div key={c.course_id}>{c.title}</div>)}
    </>
  );
}
