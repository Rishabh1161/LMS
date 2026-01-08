import jwt from "jsonwebtoken";
import { generateAccessToken } from "./generateTokens.ts";

export const refreshAccessToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "No refresh token.." });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!);
    const newAccessToken = generateAccessToken(decoded.userId);

    return res.json({ accessToken: newAccessToken });
  } catch (error) {
    console.log("Error in refresh.ts", error);
    return res.status(500).json({ message: "Invalid refresh token." });
  }
};
