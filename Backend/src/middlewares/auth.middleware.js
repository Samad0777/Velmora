import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

export const verifyUser = (req, res, next) => {
  const token = req.cookies?.accessToken;
  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    console.error("Authentication failed: JWT_SECRET is not set.");
    return res.status(500).json({ message: "Internal server error." });
  }

  let payload;
  try {
    payload = jwt.verify(token, jwtSecret);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: "Invalid or expired token." });
    }
    return next(error);
  }

  if (
    !payload ||
    typeof payload !== "object" ||
    typeof payload.sub !== "string"
  ) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }

  req.user = { id: payload.sub };
  return next();
};

export const verifyAdmin = (req, res, next) => {
  verifyUser(req, res, async (err) => {
    if (err) {
      return res.status(401).json({ message: "Authentication required." });
    }

    try {
      const user = await User.findById(req.user.id).select("role");
      if (!user || user.role !== "seller") {
        return res.status(403).json({ message: "Access denied." });
      }

      return next();
    } catch (error) {
      console.error("Seller authorization failed:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  });
};
