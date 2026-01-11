const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!["admin", "student"].includes(role))
    return res.status(400).json({ message: "Invalid role" });

  const hashed = await bcrypt.hash(password, 10);

  try {
    const user = await pool.query(
      `INSERT INTO users(name,email,password,role)
       VALUES($1,$2,$3,$4) RETURNING user_id,name,role`,
      [name, email, hashed, role]
    );
    res.json(user.rows[0]);
  } catch {
    res.status(400).json({ message: "Email already exists" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const userRes = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  const user = userRes.rows[0];

  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { user_id: user.user_id, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({
    token,
    user: { user_id: user.user_id, name: user.name, role: user.role },
  });
};
