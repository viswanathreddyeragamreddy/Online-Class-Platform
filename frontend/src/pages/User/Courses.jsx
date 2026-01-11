import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import CourseCard from "../../components/CourseCard";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/courses").then(res => setCourses(res.data));
  }, []);

  return (
    <>
      <h2>Courses</h2>
      {courses.map(c => (
        <CourseCard
          key={c.course_id}
          course={c}
          onEnroll={(id) => api.post(`/enrollments/${id}`)}
          onFav={(id) => api.post(`/favourites/${id}`)}
        />
      ))}
    </>
  );
}
