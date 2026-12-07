import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const payload = { id: userId };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * (1000 * 60 * 60 * 24),
  });
  return token;
};
