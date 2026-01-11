const pool = require("../db");

exports.create = async (req, res) => {
  const { title, description, price, level } = req.body;

  const course = await pool.query(
    `INSERT INTO courses(title,description,price,level,created_by)
     VALUES($1,$2,$3,$4,$5) RETURNING *`,
    [title, description, price, level, req.user.user_id]
  );

  res.json(course.rows[0]);
};

exports.getAll = async (req, res) => {
  const { search, level } = req.query;

  let query = "SELECT * FROM courses WHERE 1=1";
  let params = [];

  if (search) {
    params.push(`%${search}%`);
    query += ` AND title ILIKE $${params.length}`;
  }

  if (level) {
    params.push(level);
    query += ` AND level=$${params.length}`;
  }

  const courses = await pool.query(query, params);
  res.json(courses.rows);
};

exports.getOne = async (req, res) => {
  const course = await pool.query(
    "SELECT * FROM courses WHERE course_id=$1",
    [req.params.id]
  );
  res.json(course.rows[0]);
};

exports.update = async (req, res) => {
  const { title, description, price, level } = req.body;

  await pool.query(
    `UPDATE courses SET title=$1,description=$2,price=$3,level=$4
     WHERE course_id=$5`,
    [title, description, price, level, req.params.id]
  );
  res.json({ message: "Updated" });
};

exports.remove = async (req, res) => {
  await pool.query("DELETE FROM courses WHERE course_id=$1", [
    req.params.id,
  ]);
  res.json({ message: "Deleted" });
};
