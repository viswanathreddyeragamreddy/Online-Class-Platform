const pool = require("../db");

exports.add = async (req, res) => {
  try {
    await pool.query(
      `INSERT INTO favourites(user_id,course_id)
       VALUES($1,$2)`,
      [req.user.user_id, req.params.courseId]
    );
    res.json({ message: "Added" });
  } catch {
    res.status(400).json({ message: "Already added" });
  }
};

exports.remove = async (req, res) => {
  await pool.query(
    "DELETE FROM favourites WHERE user_id=$1 AND course_id=$2",
    [req.user.user_id, req.params.courseId]
  );
  res.json({ message: "Removed" });
};

exports.my = async (req, res) => {
  const data = await pool.query(
    `SELECT c.* FROM favourites f
     JOIN courses c ON f.course_id=c.course_id
     WHERE f.user_id=$1`,
    [req.user.user_id]
  );
  res.json(data.rows);
};
