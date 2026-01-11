const pool = require("../db");

exports.enroll = async (req, res) => {
  try {
    await pool.query(
      `INSERT INTO enrollments(user_id,course_id)
       VALUES($1,$2)`,
      [req.user.user_id, req.params.courseId]
    );
    res.json({ message: "Enrolled" });
  } catch {
    res.status(400).json({ message: "Already enrolled" });
  }
};

exports.myEnrollments = async (req, res) => {
  const data = await pool.query(
    `SELECT c.* FROM enrollments e
     JOIN courses c ON e.course_id=c.course_id
     WHERE e.user_id=$1`,
    [req.user.user_id]
  );
  res.json(data.rows);
};
