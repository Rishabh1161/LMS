import jwt from "jsonwebtoken";

export const verifyAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("This is authHeader: ", authHeader);
  if (!authHeader)
    return res.status(401).json({ message: "No token provided.." });

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!, (err, decoded) => {
      if (err)
        return res.status(403).json({ message: "Invalid/Expired token.." });
      console.log("This is decoded:", decoded);

      req.userId = decoded.userId;
      next();
    });
  } catch (error) {
    return res.status(500).json({ message: `is auth error ${error}` });
  }
};
