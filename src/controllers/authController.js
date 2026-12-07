import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const registerController = async (req, res) => {
  const { name, email, password } = req.body;
  //check if existing
  const userExists = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExists) {
    return res.status(400).json({ error: "User already exists" });
  }

  //hash pwd
  const salt = await bcrypt.genSalt(10);
  const hashedPass = await bcrypt.hash(password, salt);

  // create user
  const user = await prisma.user.create({
    data: { name, email, password: hashedPass },
  });

  // Generate JWT token
  const token = generateToken(user.id, res);

  return res.status(201).json({
    status: "success",
    data: { user: { id: user.id, email: user.email, name: user.name }, token },
  });
};

const loginController = async (req, res) => {
  const { email, password } = req.body;

  const existing = await prisma.user.findUnique({
    where: { email: email },
  });

  if (!existing) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  //verify pass

  const isPwdValid = await bcrypt.compare(password, existing.password);

  if (!isPwdValid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  // Generate JWT token
  const token = generateToken(existing.id, res);

  return res.status(200).json({
    status: "success",
    user: { id: existing.id, email: existing.email },
    token,
  });
};

const logoutController = async (req, res) => {
  res.cookie("jwt", "", { httpOnly: true, expires: new Date() });

  res.status(200).json({ status: "success", message: "Logout successfully" });
};

export { registerController, loginController, logoutController };
