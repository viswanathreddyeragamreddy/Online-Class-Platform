export default function CourseCard({ course, onEnroll, onFav }) {
  return (
    <div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <p>₹{course.price}</p>

      {onEnroll && (
        <button onClick={() => onEnroll(course.course_id)}>Enroll</button>
      )}

      {onFav && (
        <button onClick={() => onFav(course.course_id)}>Favourite</button>
      )}
    </div>
  );
}
