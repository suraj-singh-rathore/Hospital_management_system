import jwt from "jsonwebtoken";

export const generateToken = (user, message, statusCode, res) => {
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  const cookieName = user.role === "Admin" ? "adminToken" : "patientToken";

  res
    .status(statusCode)
    .cookie(cookieName, token, {
      httpOnly: true,
      secure: false, // true only in production (HTTPS)
      sameSite: "Lax",
      maxAge: process.env.COOKIE_EXPIR * 24 * 60 * 60 * 1000 || 86400000, // fallback 1 day
    })
    .json({
      success: true,
      message,
      user,
      token,
    });
};
