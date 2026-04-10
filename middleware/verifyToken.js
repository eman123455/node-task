import jwt from "jsonwebtoken";
export const verifyToken = (req, res, next) => {
  const token = req.headers.token;
  console.log("TOKEN:", token);
  jwt.verify(token, "eman", async (err, decoded) => {
    if (err) {
      res.status(400).json({ message: "invalid token" });
    } else {
      req.decoded = decoded;
      next();
    }
  });
};
