import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { Link } from "react-router-dom";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/courses").then(res => setCourses(res.data));
  }, []);

  const remove = async (id) => {
    await api.delete(`/courses/${id}`);
    setCourses(courses.filter(c => c.course_id !== id));
  };

  return (
    <>
      <h2>Admin Courses</h2>
      <Link to="/admin/courses/new">Add Course</Link>

      {courses.map(c => (
        <div key={c.course_id}>
          {c.title}
          <Link to={`/admin/courses/${c.course_id}`}>Edit</Link>
          <button onClick={() => remove(c.course_id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
