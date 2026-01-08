import bcrypt from "bcryptjs";
import User from "../../model/userModel.ts";
import validator from "validator";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/tokens/generateTokens.ts";

export const signUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists.." });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Enter valid email address.." });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Enter a strong password.." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false, // change to true in prod (HTTPS)
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "User registered successfully.",
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: `SignUp error, ${error}` });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User does not exists.." });
    }
    const isMatch = bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect Password" });
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    // store the refresh token in http only
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false, // must be true when on prod
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Response
    return res.status(200).json({
      message: "Login Successful",
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Login error:", error);
    return res.status(500).json({ message: "Server error, login failed" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false, // true in prod
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Logged out successfully." });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error, log out unsuccessful." });
  }
};
